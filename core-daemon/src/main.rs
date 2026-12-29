use anyhow::{Context, Result};
use log::{info, error};
use std::path::PathBuf;
use std::sync::Arc;
use tokio::net::UnixListener;
use tokio::signal::unix::{signal, SignalKind};
use tokio_stream::wrappers::UnixListenerStream;
use android_player_daemon::android_player_daemon_server::{AndroidPlayerDaemon, AndroidPlayerDaemonServer};
use android_player_daemon::{CreateInstanceRequest, CreateInstanceResponse, InstanceInfo, InstanceState, ListInstancesRequest, ListInstancesResponse, DestroyInstanceRequest, DestroyInstanceResponse, StartInstanceRequest, StartInstanceResponse, FreezeInstanceRequest, FreezeInstanceResponse, ResumeInstanceRequest, ResumeInstanceResponse, SetProxyRequest, SetProxyResponse, SetProfileRequest, SetProfileResponse};
use parking_lot::Mutex;
use indexmap::IndexMap;
use std::time::Instant;

#[derive(Debug, Clone)]
struct Instance {
    id: String,
    config: CreateInstanceRequest,
    state: InstanceState,
    created: Instant,
    cgroup_path: PathBuf,
    overlay_root: PathBuf,
    pinned: bool,
}

type Instances = Arc<Mutex<IndexMap<String, Instance>>>;

#[derive(Clone)]
struct DaemonService {
    instances: Instances,
    overlay_base: PathBuf,
    cgroup_root: PathBuf,
}

impl DaemonService {
    fn new(overlay_base: PathBuf, cgroup_root: PathBuf) -> Self {
        Self { instances: Arc::new(Mutex::new(IndexMap::new())), overlay_base, cgroup_root }
    }

    fn generate_id() -> String {
        let ts = chrono::Utc::now().timestamp_nanos_opt().unwrap_or(0);
        format!("inst-{ts}")
    }

    fn instance_cgroup_path(&self, id: &str) -> PathBuf {
        self.cgroup_root.join(id)
    }

    fn instance_overlay_path(&self, id: &str) -> PathBuf {
        self.overlay_base.join(id)
    }

    fn setup_cgroup(&self, id: &str, cfg: &CreateInstanceRequest) -> Result<PathBuf> {
        let path = self.instance_cgroup_path(id);
        std::fs::create_dir_all(&path).with_context(|| format!("create cgroup dir {:?}", path))?;
        let subtree = self.cgroup_root.join("cgroup.subtree_control");
        let _ = std::fs::write(&subtree, "+memory +cpu");

        if let Some(ref instance_cfg) = cfg.config {
            if let Some(ref ram) = instance_cfg.ram {
                if ram.max_mb > 0 {
                    let max = ram.max_mb as u64 * 1024 * 1024;
                    let _ = std::fs::write(path.join("memory.max"), max.to_string());
                    let high = (max as f64 * 0.8) as u64;
                    let _ = std::fs::write(path.join("memory.high"), high.to_string());
                    let _ = std::fs::write(path.join("memory.swappiness"), ram.swappiness.to_string());
                }
            }
            if let Some(ref cpu) = instance_cfg.cpu {
                let weight = if cpu.cores > 0 { cpu.cores * 10 } else { 100 };
                let _ = std::fs::write(path.join("cpu.weight"), weight.to_string());
            }
        }

        // KSM tuning (/sys/kernel/mm/ksm/run)
        let ksm_run = "/sys/kernel/mm/ksm/run";
        if std::path::Path::new(ksm_run).exists() {
            let _ = std::fs::write(ksm_run, "1");
        }

        Ok(path)
    }

    fn setup_overlay(&self, id: &str) -> Result<PathBuf> {
        let base = self.instance_overlay_path(id);
        let lower = base.join("lower");
        let upper = base.join("upper");
        let work = base.join("work");
        let merged = base.join("merged");
        for p in [&lower, &upper, &work, &merged] {
            std::fs::create_dir_all(p)?;
        }
        use nix::mount::{mount, MsFlags};
        let data = format!("lowerdir={},upperdir={},workdir={}", lower.display(), upper.display(), work.display());
        let _ = mount(Some("overlay"), &merged, Some("overlay"), MsFlags::empty(), Some(data.as_str()));
        Ok(merged)
    }
}

#[tonic::async_trait]
impl AndroidPlayerDaemon for DaemonService {
    async fn create_instance(&self, request: tonic::Request<CreateInstanceRequest>) -> Result<tonic::Response<CreateInstanceResponse>, tonic::Status> {
        let cfg = request.into_inner();
        let id = Self::generate_id();
        let cgroup_path = self.setup_cgroup(&id, &cfg)
            .map_err(|e| tonic::Status::internal(e.to_string()))?;
        let overlay_root = self.setup_overlay(&id)
            .map_err(|e| tonic::Status::internal(e.to_string()))?;
        let instance = Instance {
            id: id.clone(),
            config: cfg,
            state: InstanceState::Created,
            created: Instant::now(),
            cgroup_path,
            overlay_root,
            pinned: false,
        };
        self.instances.lock().insert(id.clone(), instance);
        Ok(tonic::Response::new(CreateInstanceResponse { instance_id: id, state: InstanceState::Created as i32 }))
    }

    async fn start_instance(&self, request: tonic::Request<StartInstanceRequest>) -> Result<tonic::Response<StartInstanceResponse>, tonic::Status> {
        let req = request.into_inner();
        let mut instances = self.instances.lock();
        let inst = instances.get_mut(&req.instance_id).ok_or_else(|| tonic::Status::not_found("instance not found"))?;
        inst.state = InstanceState::Running;
        Ok(tonic::Response::new(StartInstanceResponse { state: InstanceState::Running as i32 }))
    }

    async fn freeze_instance(&self, request: tonic::Request<FreezeInstanceRequest>) -> Result<tonic::Response<FreezeInstanceResponse>, tonic::Status> {
        let req = request.into_inner();
        let mut instances = self.instances.lock();
        let inst = instances.get_mut(&req.instance_id).ok_or_else(|| tonic::Status::not_found("instance not found"))?;
        if inst.pinned {
            error!("freeze_instance skipped: instance {} is pinned/unfreezable", req.instance_id);
            return Ok(tonic::Response::new(FreezeInstanceResponse { state: inst.state as i32 }));
        }
        let freeze_path = inst.cgroup_path.join("cgroup.freeze");
        let _ = std::fs::write(&freeze_path, "1");
        inst.state = InstanceState::Frozen;
        Ok(tonic::Response::new(FreezeInstanceResponse { state: InstanceState::Frozen as i32 }))
    }

    async fn resume_instance(&self, request: tonic::Request<ResumeInstanceRequest>) -> Result<tonic::Response<ResumeInstanceResponse>, tonic::Status> {
        let req = request.into_inner();
        let mut instances = self.instances.lock();
        let inst = instances.get_mut(&req.instance_id).ok_or_else(|| tonic::Status::not_found("instance not found"))?;
        let freeze_path = inst.cgroup_path.join("cgroup.freeze");
        let _ = std::fs::write(&freeze_path, "0");
        inst.state = InstanceState::Running;
        Ok(tonic::Response::new(ResumeInstanceResponse { state: InstanceState::Running as i32 }))
    }

    async fn destroy_instance(&self, request: tonic::Request<DestroyInstanceRequest>) -> Result<tonic::Response<DestroyInstanceResponse>, tonic::Status> {
        let req = request.into_inner();
        let mut instances = self.instances.lock();
        if let Some(inst) = instances.shift_remove(&req.instance_id) {
            let _ = nix::mount::umount(&inst.overlay_root);
            let _ = std::fs::remove_dir_all(inst.overlay_root.parent().unwrap());
            let _ = std::fs::remove_dir_all(&inst.cgroup_path);
            Ok(tonic::Response::new(DestroyInstanceResponse { ok: true }))
        } else {
            Err(tonic::Status::not_found("instance not found"))
        }
    }

    async fn set_proxy(&self, request: tonic::Request<SetProxyRequest>) -> Result<tonic::Response<SetProxyResponse>, tonic::Status> {
        let req = request.into_inner();
        let mut instances = self.instances.lock();
        if let Some(inst) = instances.get_mut(&req.instance_id) {
            if let Some(ref mut config) = inst.config.config {
                config.proxy = req.proxy;
            }
            Ok(tonic::Response::new(SetProxyResponse { ok: true }))
        } else {
            Err(tonic::Status::not_found("instance not found"))
        }
    }

    async fn set_profile(&self, request: tonic::Request<SetProfileRequest>) -> Result<tonic::Response<SetProfileResponse>, tonic::Status> {
        let req = request.into_inner();
        let mut instances = self.instances.lock();
        if let Some(inst) = instances.get_mut(&req.instance_id) {
            if let Some(ref mut config) = inst.config.config {
                config.profile_id = req.profile_id;
            }
            Ok(tonic::Response::new(SetProfileResponse { ok: true }))
        } else {
            Err(tonic::Status::not_found("instance not found"))
        }
    }

    async fn list_instances(&self, _request: tonic::Request<ListInstancesRequest>) -> Result<tonic::Response<ListInstancesResponse>, tonic::Status> {
        let instances = self.instances.lock();
        let list = instances.iter().map(|(_, i)| InstanceInfo {
            instance_id: i.id.clone(),
            state: i.state as i32,
            config: i.config.config.clone(),
            uptime_ms: i.created.elapsed().as_millis() as i64,
        }).collect();
        Ok(tonic::Response::new(ListInstancesResponse { instances: list }))
    }
}

#[tokio::main]
async fn main() -> Result<()> {
    env_logger::init();
    let socket_path = "/run/android-player/daemon.sock";
    if let Some(parent) = std::path::Path::new(socket_path).parent() {
        let _ = std::fs::create_dir_all(parent);
    }
    let _ = std::fs::remove_file(socket_path);
    let listener = UnixListener::bind(socket_path).context("bind unix socket")?;
    let incoming = UnixListenerStream::new(listener);

    let overlay_base = PathBuf::from("/run/android-player/overlays");
    let cgroup_root = PathBuf::from("/sys/fs/cgroup/android-player");
    let _ = std::fs::create_dir_all(&cgroup_root);
    let _ = std::fs::create_dir_all(&overlay_base);

    let service = DaemonService::new(overlay_base, cgroup_root);
    info!("Daemon listening on {}", socket_path);

    let server = tonic::transport::Server::builder()
        .add_service(AndroidPlayerDaemonServer::new(service));

    let mut sigint = signal(SignalKind::interrupt())?;
    let mut sigterm = signal(SignalKind::terminate())?;
    let graceful = async move {
        tokio::select! {
            _ = sigint.recv() => { info!("SIGINT received"); },
            _ = sigterm.recv() => { info!("SIGTERM received"); },
        }
    };
    server.serve_with_incoming_shutdown(incoming, graceful).await?;
    Ok(())
}