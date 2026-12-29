//! Tauri command handlers: the bridge between the frontend and the daemon /
//! SHM ring / keymapper / proxy / profile subsystems.

use crate::daemon_client;
use crate::keymapper::{KeymapBinding, Keymapper};
use crate::memory::MemoryGate;
use crate::profiles;
use crate::proxy;
use crate::state::{AppState, MemoryReport};
use crate::tab_model::InstanceConfig;
use serde::{Deserialize, Serialize};
use std::time::Instant;
use tauri::State;

thread_local! {
    static SWITCH_TIMER: std::cell::Cell<Option<Instant>> = std::cell::Cell::new(None);
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NewInstance {
    pub name: String,
    pub package: String,
    pub mode: String,
    pub width: u32,
    pub height: u32,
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

#[tauri::command]
pub async fn list_instances(state: State<'_, AppState>) -> Result<Vec<crate::state::TabInstance>, String> {
    daemon_client::refresh_state(&*state).await?;
    Ok(state.tabs())
}

#[tauri::command]
pub async fn create_instance(state: State<'_, AppState>, config: NewInstance) -> Result<String, String> {
    let id = daemon_client::create_instance(&InstanceConfig {
        mode: config.mode.clone(),
        resolution_width: config.width,
        resolution_height: config.height,
        dpi: config.dpi,
        refresh_rate: config.refresh_rate,
        orientation: config.orientation.clone(),
        proxy_type: config.proxy_type.clone(),
        proxy_host: config.proxy_host.clone(),
        proxy_port: config.proxy_port,
        proxy_username: config.proxy_username.clone(),
        proxy_password: config.proxy_password.clone(),
        model_preset: config.model_preset.clone(),
    }).await?;
    let tab = crate::state::TabInstance {
        id: id.clone(),
        name: config.name,
        package: config.package,
        active: false,
        ram_mb: 0,
        fps: 0.0,
        proxy_status: false,
        suspended: false,
        pinned: false,
        dma_buf_id: -1,
        config: InstanceConfig {
            mode: config.mode,
            resolution_width: config.width,
            resolution_height: config.height,
            dpi: config.dpi,
            refresh_rate: config.refresh_rate,
            orientation: config.orientation,
            proxy_type: config.proxy_type,
            proxy_host: config.proxy_host,
            proxy_port: config.proxy_port,
            proxy_username: config.proxy_username,
            proxy_password: config.proxy_password,
            model_preset: config.model_preset,
            ..Default::default()
        },
    };
    state.set_tab(tab, false);
    Ok(id)
}

#[tauri::command]
pub async fn start_instance(state: State<'_, AppState>, id: String) -> Result<(), String> {
    daemon_client::start_instance(&id).await?;
    if let Some(tab) = state.tab_by_id(&id) {
        state.set_tab(crate::state::TabInstance { active: true, ..tab }, true);
    }
    Ok(())
}

#[tauri::command]
pub async fn suspend_instance(state: State<'_, AppState>, id: String) -> Result<(), String> {
    daemon_client::suspend_instance(&id).await?;
    if let Some(tab) = state.tab_by_id(&id) {
        state.set_tab(crate::state::TabInstance { suspended: true, ..tab }, tab.active);
    }
    Ok(())
}

#[tauri::command]
pub async fn resume_instance(state: State<'_, AppState>, id: String) -> Result<(), String> {
    daemon_client::resume_instance(&id).await?;
    if let Some(tab) = state.tab_by_id(&id) {
        state.set_tab(crate::state::TabInstance { suspended: false, ..tab }, tab.active);
    }
    Ok(())
}

#[tauri::command]
pub async fn destroy_instance(id: String) -> Result<(), String> {
    daemon_client::destroy_instance(&id).await?;
    Ok(())
}

#[tauri::command]
pub fn toggle_pin(state: State<'_, AppState>, id: String) -> Result<(), String> {
    let tab = state.tab_by_id(&id).ok_or("tab not found")?;
    state.set_tab(crate::state::TabInstance { pinned: !tab.pinned, ..tab }, tab.active);
    Ok(())
}

#[tauri::command]
pub async fn switch_tab(state: State<'_, AppState>, id: String) -> Result<(), String> {
    SWITCH_TIMER.with(|cell| cell.set(Some(Instant::now())));
    daemon_client::refresh_state(&*state).await?;
    // mark the requested id active
    if let Some(tab) = state.tab_by_id(&id) {
        state.set_tab(tab, true);
    }
    let ms = SWITCH_TIMER.with(|cell| cell.take().map(|i| i.elapsed().as_millis() as u64));
    if let Some(ms) = ms {
        eprintln!("[host-ui] tab switch {id}: {ms} ms");
    }
    Ok(())
}


#[tauri::command]
pub fn memory_report(state: State<'_, AppState>) -> Result<MemoryReport, String> {
    let mut gate = MemoryGate::default();
    let snap = gate.snapshot();
    Ok(MemoryReport {
        total_ram_mb: state.total_ram_mb(),
        idle_ram_mb: state.idle_ram_mb(),
        peak_ram_mb: state.idle_ram_mb(),
        idle_under_60mb: snap.under_budget,
    })
}

#[tauri::command]
pub fn proxy_test(cfg: proxy::ProxyConfig) -> Result<proxy::ProxyTestResult, String> {
    proxy::proxy_test(cfg)
}

#[tauri::command]
pub fn proxy_bulk_import(entries: Vec<proxy::ProxyConfig>) -> Result<usize, String> {
    proxy::proxy_bulk_import(entries)
}

#[tauri::command]
pub async fn proxy_set(state: State<'_, AppState>, tab_id: String, cfg: proxy::ProxyConfig) -> Result<(), String> {
    daemon_client::set_proxy(
        &tab_id,
        &cfg.r#type,
        &cfg.host,
        cfg.port,
        cfg.username.as_deref().unwrap_or(""),
        cfg.password.as_deref().unwrap_or(""),
    ).await?;
    if let Some(tab) = state.tab_by_id(&tab_id) {
        state.set_tab(crate::state::TabInstance { proxy_status: true, ..tab }, tab.active);
    }
    Ok(())
}

#[tauri::command]
pub fn keymap_save(package: String, key: String, action: String) -> Result<(), String> {
    Keymapper::new().save_keymap(&KeymapBinding { package, key, action })
}

#[tauri::command]
pub fn keymap_load(package: String) -> Result<Vec<KeymapBinding>, String> {
    crate::keymapper::keymap_load(package)
}

#[tauri::command]
pub fn list_profiles() -> Result<Vec<profiles::DevicePreset>, String> {
    profiles::list_profiles()
}

#[tauri::command]
pub fn apply_profile(preset_id: String, width: u32, height: u32, dpi: u32, refresh_rate: u32, orientation: String) -> Result<InstanceConfig, String> {
    profiles::apply_profile(preset_id, width, height, dpi, refresh_rate, orientation)
}
