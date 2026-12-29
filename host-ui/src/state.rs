//! Shared application state: instance registry, memory accounting, FPS/RAM badges.

pub use crate::tab_model::TabInstance;

use parking_lot::Mutex;
use serde::{Deserialize, Serialize};
use std::collections::HashMap;

/// Per-instance live metrics reported by the daemon / GPU bridge.
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct InstanceStats {
    pub ram_mb: u64,
    pub fps: f32,
    pub proxy_ok: bool,
    pub pinned: bool,
}

/// Serialised model of one tab instance sent to the frontend.
/// (defined in tab_model.rs and re-exported above)

#[derive(Default)]
struct Inner {
    tabs: HashMap<String, TabInstance>,
    active_id: Option<String>,
    total_ram_mb: u64,
    peak_ram_mb: u64,
}

/// Application-wide state shared across command invocations.
#[derive(Default)]
pub struct AppState {
    inner: Mutex<Inner>,
}

impl AppState {
    pub fn new() -> std::io::Result<Self> {
        Ok(Self::default())
    }

    pub fn tabs(&self) -> Vec<TabInstance> {
        let i = self.inner.lock();
        let mut v: Vec<TabInstance> = i.tabs.values().cloned().collect();
        v.sort_by(|a, b| a.id.cmp(&b.id));
        v
    }

    pub fn active_id(&self) -> Option<String> {
        self.inner.lock().active_id.clone()
    }

    pub fn set_tab(&self, tab: TabInstance, active: bool) {
        let mut i = self.inner.lock();
        let prev_active = i.active_id.clone();
        if active {
            i.active_id = Some(tab.id.clone());
        }
        let mut entry = tab.clone();
        entry.active = active;
        i.tabs.insert(tab.id.clone(), entry);
        if active && prev_active.as_ref() != Some(&tab.id) {
            if let Some(prev) = prev_active.and_then(|id| i.tabs.get_mut(&id)) {
                prev.active = false;
            }
        }
        let total: u64 = i.tabs.values().map(|t| t.ram_mb).sum();
        i.total_ram_mb = total;
        if total > i.peak_ram_mb {
            i.peak_ram_mb = total;
        }
    }

    pub fn remove_tab(&self, id: &str) {
        let mut i = self.inner.lock();
        i.tabs.remove(id);
        if i.active_id.as_deref() == Some(id) {
            i.active_id = i.tabs.keys().next().cloned();
        }
    }

    pub fn total_ram_mb(&self) -> u64 {
        self.inner.lock().total_ram_mb
    }

    pub fn idle_ram_mb(&self) -> u64 {
        self.inner.lock().total_ram_mb
    }

    pub fn tab_by_id(&self, id: &str) -> Option<TabInstance> {
        self.inner.lock().tabs.get(id).cloned()
    }
}

unsafe impl Send for AppState {}
unsafe impl Sync for AppState {}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MemoryReport {
    pub total_ram_mb: u64,
    pub idle_ram_mb: u64,
    pub peak_ram_mb: u64,
    pub idle_under_60mb: bool,
}
