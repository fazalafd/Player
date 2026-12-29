//! Daemon gRPC client over the Unix socket (/run/android-player/daemon.sock).
//! Uses the prost/tonic types generated from contracts/proto/daemon-api.proto
//! via the android-player-daemon crate, connected over UDS via
//! tonic::transport::Endpoint::connect_with_connector.

use crate::state::AppState;
use crate::tab_model::InstanceConfig;
use android_player_daemon::{
    CreateInstanceRequest, DestroyInstanceRequest, FreezeInstanceRequest,
    InstanceConfig as DaemonInstanceConfig, InstanceInfo, ListInstancesRequest,
    MobileProfile, ProxyConfig as DaemonProxyConfig, ResumeInstanceRequest,
    SetProfileRequest, SetProxyRequest, Size, StartInstanceRequest,
};
use android_player_daemon::android_player_daemon_client::AndroidPlayerDaemonClient;
use android_player_daemon::{InstanceMode, Orientation, ProxyType};
use tonic::transport::{Channel, Endpoint, Uri};
use tokio::net::UnixStream;

const DAEMON_SOCK: &str = "/run/android-player/daemon.sock";

pub type DaemonClient = AndroidPlayerDaemonClient<Channel>;

pub async fn client() -> Result<DaemonClient, String> {
    let endpoint = Endpoint::new("http://localhost").map_err(|e| format!("endpoint: {e}"))?;
    let connector = tower::service_fn(move |_uri: Uri| {
        let path = DAEMON_SOCK.to_string();
        async move {
            UnixStream::connect(&path)
                .await
                .map_err(|e| std::io::Error::new(std::io::ErrorKind::Other, e))
        }
    });
    let channel = endpoint
        .connect_with_connector(connector)
        .await
        .map_err(|e| format!("connect failed: {e}"))?;
    Ok(AndroidPlayerDaemonClient::new(channel))
}

pub async fn list_instances() -> Result<Vec<InstanceInfo>, String> {
    let mut c = client().await?;
    let resp = c
        .list_instances(tonic::Request::new(ListInstancesRequest {}))
        .await
        .map_err(|e| e.to_string())?;
    Ok(resp.into_inner().instances)
}

pub async fn create_instance(config: &InstanceConfig) -> Result<String, String> {
    let mut c = client().await?;
    let daemo = DaemonInstanceConfig {
        instance_id: String::new(),
        mode: mode_to_i32(&config.mode),
        profile_id: config.model_preset.clone().unwrap_or_default(),
        resolution: Some(Size {
            width: config.resolution_width as i32,
            height: config.resolution_height as i32,
        }),
        dpi: config.dpi as i32,
        refresh_hz: config.refresh_rate as i32,
        cpu: None,
        ram: None,
        proxy: Some(DaemonProxyConfig {
            r#type: proxy_type_to_i32(&config.proxy_type),
            host: config.proxy_host.clone(),
            port: config.proxy_port as i32,
            username: config.proxy_username.clone(),
            password: config.proxy_password.clone(),
            dns_mode: 0,
            kill_switch: false,
        }),
        auto_freeze: false,
        auto_freeze_ms: 0,
        mobile: Some(MobileProfile {
            model_preset: config.model_preset.clone().unwrap_or_default(),
            width: config.resolution_width as i32,
            height: config.resolution_height as i32,
            dpi: config.dpi as i32,
            refresh_hz: config.refresh_rate as i32,
            orientation: orientation_to_i32(&config.orientation),
            match_proxy_locale: false,
        }),
    };
    let req = tonic::Request::new(CreateInstanceRequest {
        config: Some(daemo),
    });
    let resp = c.create_instance(req).await.map_err(|e| e.to_string())?;
    Ok(resp.into_inner().instance_id)
}

pub async fn start_instance(id: &str) -> Result<(), String> {
    let mut c = client().await?;
    let req = tonic::Request::new(StartInstanceRequest { instance_id: id.into() });
    c.start_instance(req).await.map_err(|e| e.to_string())?;
    Ok(())
}

pub async fn suspend_instance(id: &str) -> Result<(), String> {
    let mut c = client().await?;
    let req = tonic::Request::new(FreezeInstanceRequest { instance_id: id.into() });
    c.freeze_instance(req).await.map_err(|e| e.to_string())?;
    Ok(())
}

pub async fn resume_instance(id: &str) -> Result<(), String> {
    let mut c = client().await?;
    let req = tonic::Request::new(ResumeInstanceRequest { instance_id: id.into() });
    c.resume_instance(req).await.map_err(|e| e.to_string())?;
    Ok(())
}

pub async fn destroy_instance(id: &str) -> Result<(), String> {
    let mut c = client().await?;
    let req = tonic::Request::new(DestroyInstanceRequest {
        instance_id: id.into(),
        force: false,
    });
    c.destroy_instance(req).await.map_err(|e| e.to_string())?;
    Ok(())
}

pub async fn set_proxy(
    id: &str,
    proxy_type: &str,
    host: &str,
    port: u32,
    username: &str,
    password: &str,
) -> Result<(), String> {
    let mut c = client().await?;
    let req = tonic::Request::new(SetProxyRequest {
        instance_id: id.into(),
        proxy: Some(DaemonProxyConfig {
            r#type: proxy_type_to_i32(proxy_type),
            host: host.into(),
            port: port as i32,
            username: username.into(),
            password: password.into(),
            dns_mode: 0,
            kill_switch: false,
        }),
    });
    c.set_proxy(req).await.map_err(|e| e.to_string())?;
    Ok(())
}

pub async fn set_profile(
    id: &str,
    preset: &str,
    width: u32,
    height: u32,
    dpi: u32,
    refresh: u32,
    orientation: &str,
) -> Result<(), String> {
    let mut c = client().await?;
    let req = tonic::Request::new(SetProfileRequest {
        instance_id: id.into(),
        profile_id: preset.into(),
        mobile: Some(MobileProfile {
            model_preset: preset.into(),
            width: width as i32,
            height: height as i32,
            dpi: dpi as i32,
            refresh_hz: refresh as i32,
            orientation: orientation_to_i32(orientation),
            match_proxy_locale: false,
        }),
    });
    c.set_profile(req).await.map_err(|e| e.to_string())?;
    Ok(())
}

/// Refresh the UI state from the daemon (called on tab list / switch).
pub async fn refresh_state(state: &AppState) -> Result<(), String> {
    let instances = list_instances().await?;
    for inst in instances {
        let active = inst.state == 2; // Running
        let suspended = inst.state == 3; // Frozen
        let proxy_ok = inst
            .config
            .as_ref()
            .and_then(|c| c.proxy.as_ref())
            .map(|p| p.r#type != 0)
            .unwrap_or(false);
        let ram_mb = inst
            .config
            .as_ref()
            .and_then(|c| c.ram.as_ref())
            .map(|r| r.max_mb as u64)
            .unwrap_or(0);
        let name = inst
            .config
            .as_ref()
            .map(|c| c.profile_id.clone())
            .unwrap_or_else(|| inst.instance_id.clone());
        let config = ui_config(&inst);
        let tab = crate::state::TabInstance {
            id: inst.instance_id.clone(),
            name,
            package: String::new(),
            active,
            ram_mb,
            fps: 0.0,
            proxy_status: proxy_ok,
            suspended,
            pinned: false,
            dma_buf_id: -1,
            config,
        };
        state.set_tab(tab, active);
    }
    Ok(())
}

fn ui_config(inst: &InstanceInfo) -> InstanceConfig {
    let icfg = inst.config.as_ref();
    InstanceConfig {
        mode: icfg.map(|c| mode_to_string(c.mode)).unwrap_or("phone").to_string(),
        resolution_width: icfg
            .and_then(|c| c.resolution.as_ref())
            .map(|s| s.width as u32)
            .unwrap_or(1080),
        resolution_height: icfg
            .and_then(|c| c.resolution.as_ref())
            .map(|s| s.height as u32)
            .unwrap_or(2400),
        dpi: icfg.map(|c| c.dpi as u32).unwrap_or(480),
        refresh_rate: icfg.map(|c| c.refresh_hz as u32).unwrap_or(90),
        orientation: icfg
            .and_then(|c| c.mobile.as_ref())
            .map(|m| orientation_to_string(m.orientation))
            .unwrap_or("portrait")
            .to_string(),
        proxy_type: icfg
            .and_then(|c| c.proxy.as_ref())
            .map(|p| proxy_type_to_string(p.r#type))
            .unwrap_or("none")
            .to_string(),
        proxy_host: icfg
            .and_then(|c| c.proxy.as_ref())
            .map(|p| p.host.clone())
            .unwrap_or_default(),
        proxy_port: icfg
            .and_then(|c| c.proxy.as_ref())
            .map(|p| p.port as u32)
            .unwrap_or(0),
        proxy_username: icfg
            .and_then(|c| c.proxy.as_ref())
            .map(|p| p.username.clone())
            .unwrap_or_default(),
        proxy_password: icfg
            .and_then(|c| c.proxy.as_ref())
            .map(|p| p.password.clone())
            .unwrap_or_default(),
        model_preset: icfg
            .and_then(|c| c.mobile.as_ref())
            .map(|m| m.model_preset.clone()),
    }
}

fn mode_to_i32(m: &str) -> i32 {
    match m {
        "tablet" => InstanceMode::Tablet as i32,
        "windowed" => InstanceMode::Windowed as i32,
        "fullscreen" => InstanceMode::Fullscreen as i32,
        "headless" => InstanceMode::Headless as i32,
        _ => InstanceMode::Phone as i32,
    }
}
fn mode_to_string(m: i32) -> &'static str {
    match m {
        2 => "tablet",
        3 => "windowed",
        4 => "fullscreen",
        5 => "headless",
        _ => "phone",
    }
}
fn proxy_type_to_i32(t: &str) -> i32 {
    match t {
        "http" => ProxyType::Http as i32,
        "https" => ProxyType::Https as i32,
        "socks4" => ProxyType::Socks4 as i32,
        "socks5" => ProxyType::Socks5 as i32,
        "socks5-password" => ProxyType::Socks5Password as i32,
        _ => ProxyType::None as i32,
    }
}
fn proxy_type_to_string(t: i32) -> &'static str {
    match t {
        1 => "http",
        2 => "https",
        3 => "socks4",
        4 => "socks5",
        5 => "socks5-password",
        _ => "none",
    }
}
fn orientation_to_i32(o: &str) -> i32 {
    if o == "landscape" {
        Orientation::Landscape as i32
    } else {
        Orientation::Portrait as i32
    }
}
fn orientation_to_string(o: i32) -> &'static str {
    if o == 2 {
        "landscape"
    } else {
        "portrait"
    }
}
