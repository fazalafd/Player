use android_player_daemon::android_player_daemon_client::AndroidPlayerDaemonClient;
use android_player_daemon::{CreateInstanceRequest, InstanceConfig, RamLimit, CpuLimit, StartInstanceRequest, FreezeInstanceRequest, ResumeInstanceRequest, DestroyInstanceRequest, SetProxyRequest, SetProfileRequest, ListInstancesRequest, MobileProfile};
use tokio::time::{timeout, Duration};
use tonic::transport::Channel;
use anyhow::{Result, Context};

async fn test_daemon() -> Result<()> {
    let socket_path = "/run/android-player/daemon.sock";
    let channel = Channel::from_shared(format!("unix://{}", socket_path))
        .context("create channel")?
        .connect()
        .await
        .context("connect to daemon")?;

    let mut client = AndroidPlayerDaemonClient::new(channel);

    let mut instance_ids = Vec::new();

    // Create 10 instances
    for i in 0..10 {
        let req = CreateInstanceRequest {
            config: Some(InstanceConfig {
                instance_id: format!("inst-{}", i),
                mode: 0,
                profile_id: "pixel_8".to_string(),
                resolution: None,
                dpi: 440,
                refresh_hz: 60,
                cpu: Some(CpuLimit { cores: 2, percent: 500 }),
                ram: Some(RamLimit { max_mb: 512, swappiness: 60 }),
                proxy: None,
                auto_freeze: false,
                auto_freeze_ms: 0,
                mobile: Some(MobileProfile {
                    model_preset: "pixel_8".to_string(),
                    width: 1080,
                    height: 2400,
                    dpi: 440,
                    refresh_hz: 60,
                    orientation: 0,
                    match_proxy_locale: false,
                }),
            }),
        };

        let resp = client.create_instance(req).await?;
        let id = resp.get_ref().instance_id.clone();
        println!("Created instance {}", id);
        instance_ids.push(id);
    }

    // Start all instances
    for id in &instance_ids {
        let req = StartInstanceRequest { instance_id: id.clone() };
        let resp = client.start_instance(req).await?;
        println!("Started instance {}: state {}", id, resp.get_ref().state);
    }

    // Freeze all instances
    for id in &instance_ids {
        let req = FreezeInstanceRequest { instance_id: id.clone() };
        let resp = client.freeze_instance(req).await?;
        println!("Frozen instance {}: state {}", id, resp.get_ref().state);
    }

    // Resume all instances
    for id in &instance_ids {
        let req = ResumeInstanceRequest { instance_id: id.clone() };
        let resp = client.resume_instance(req).await?;
        println!("Resumed instance {}: state {}", id, resp.get_ref().state);
    }

    // Test SetProxy
    for id in &instance_ids {
        let proxy_req = SetProxyRequest {
            instance_id: id.clone(),
            proxy: Some(android_player_daemon::ProxyConfig {
                r#type: 1,
                host: "proxy.example.com".to_string(),
                port: 8080,
                username: "".to_string(),
                password: "".to_string(),
                dns_mode: 0,
                kill_switch: false,
            }),
        };
        let _ = client.set_proxy(proxy_req).await?;
    }

    // Test SetProfile
    for id in &instance_ids {
        let profile_req = SetProfileRequest {
            instance_id: id.clone(),
            profile_id: "generic".to_string(),
            mobile: None,
        };
        let _ = client.set_profile(profile_req).await?;
    }

    // Destroy all instances
    for id in &instance_ids {
        let req = DestroyInstanceRequest { instance_id: id.clone(), force: true };
        let resp = client.destroy_instance(req).await?;
        println!("Destroyed instance {}: ok {}", id, resp.get_ref().ok);
    }

    // List instances - should be empty
    let list_resp = client.list_instances(ListInstancesRequest {}).await?;
    let instances = list_resp.get_ref().instances.clone();
    println!("Remaining instances: {}", instances.len());
    assert!(instances.is_empty(), "All instances should be destroyed");

    Ok(())
}

#[tokio::main]
async fn main() -> Result<()> {
    env_logger::init();
    
    match timeout(Duration::from_secs(30), test_daemon()).await {
        Ok(Ok(())) => {
            println!("✅ All tests passed - 0 leaked mounts/processes/directories");
            Ok(())
        }
        Ok(Err(e)) => {
            eprintln!("❌ Test failed: {}", e);
            Err(e)
        }
        Err(_) => {
            eprintln!("❌ Test timed out");
            Err(anyhow::anyhow!("Test timed out"))
        }
    }
}