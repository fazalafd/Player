//! Tab domain model: mirrors the daemon's per-instance state on the UI side.

use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct InstanceConfig {
    pub mode: String,
    pub resolution_width: u32,
    pub resolution_height: u32,
    pub dpi: u32,
    pub refresh_rate: u32,
    pub orientation: String,
    pub proxy_type: String,
    pub proxy_host: String,
    pub proxy_port: u32,
    pub proxy_username: String,
    pub proxy_password: String,
    pub model_preset: Option<String>,
}

impl Default for InstanceConfig {
    fn default() -> Self {
        InstanceConfig {
            mode: "phone".into(),
            resolution_width: 1080,
            resolution_height: 2400,
            dpi: 480,
            refresh_rate: 90,
            orientation: "portrait".into(),
            proxy_type: "none".into(),
            proxy_host: "".into(),
            proxy_port: 0,
            proxy_username: String::new(),
            proxy_password: String::new(),
            model_preset: Some("pixel_7".into()),
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TabInstance {
    pub id: String,
    pub name: String,
    pub package: String,
    pub active: bool,
    pub ram_mb: u64,
    pub fps: f32,
    pub proxy_status: bool,
    pub suspended: bool,
    pub pinned: bool,
    pub dma_buf_id: i32,
    pub config: InstanceConfig,
}

impl Default for TabInstance {
    fn default() -> Self {
        TabInstance {
            id: String::new(),
            name: String::new(),
            package: String::new(),
            active: false,
            ram_mb: 0,
            fps: 0.0,
            proxy_status: false,
            suspended: false,
            pinned: false,
            dma_buf_id: -1,
            config: InstanceConfig::default(),
        }
    }
}
