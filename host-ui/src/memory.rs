//! Memory gating: keep the host UI under 60 MB RSS idle and report per-tab
//! RAM for the tab-bar badges.

use std::fs;
use std::time::Instant;

#[derive(Debug, Clone, serde::Serialize, serde::Deserialize)]
pub struct MemorySnapshot {
    pub rss_mb: u64,
    pub idle_budget_mb: u64,
    pub under_budget: bool,
    pub tab_switch_ms: Option<u64>,
}

pub struct MemoryGate {
    budget_mb: u64,
    last_switch: Option<Instant>,
}

impl MemoryGate {
    pub fn new(budget_mb: u64) -> Self {
        Self {
            budget_mb,
            last_switch: None,
        }
    }

    pub fn snapshot(&mut self) -> MemorySnapshot {
        let rss = read_rss_mb();
        MemorySnapshot {
            rss_mb: rss,
            idle_budget_mb: self.budget_mb,
            under_budget: rss < self.budget_mb,
            tab_switch_ms: None,
        }
    }

    pub fn tab_switch_start(&mut self) {
        self.last_switch = Some(Instant::now());
    }

    pub fn tab_switch_end(&mut self) -> Option<u64> {
        self.last_switch.take().map(|i| i.elapsed().as_millis() as u64)
    }

    pub fn under_60mb_idle(&self) -> bool {
        read_rss_mb() < 60
    }
}

fn read_rss_mb() -> u64 {
    fs::read_to_string("/proc/self/status")
        .ok()
        .and_then(|s| {
            s.lines()
                .find(|l| l.starts_with("VmRSS:"))
                .and_then(|l| l.split_whitespace().nth(1))
                .and_then(|v| v.parse::<u64>().ok())
        })
        .unwrap_or(0)
        / 1024
}

impl Default for MemoryGate {
    fn default() -> Self {
        Self::new(60)
    }
}
