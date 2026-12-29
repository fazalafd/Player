//! Device profile selector: reads presets from device-profiles/profiles/*.json
//! and validates them against contracts/schemas/instance-config.json ranges.

use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::fs;

use crate::tab_model::InstanceConfig;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DevicePreset {
    pub preset_id: String,
    pub name: String,
    pub display: DeviceDisplay,
    pub api_level: u32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DeviceDisplay {
    pub width: u32,
    pub height: u32,
    pub dpi: u32,
    pub refresh_hz: u32,
    pub orientation: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ProfileSelection {
    pub preset_id: String,
    pub width: u32,
    pub height: u32,
    pub dpi: u32,
    pub refresh_rate: u32,
    pub orientation: String,
}

const PROFILES_DIR: &str = "/home/ubuntu/android-player/device-profiles/profiles";

const WIDTH_RANGE: (u32, u32) = (16, 7680);
const HEIGHT_RANGE: (u32, u32) = (16, 4320);
const DPI_RANGE: (u32, u32) = (40, 640);
const REFRESH_RANGE: (u32, u32) = (10, 240);

pub struct ProfileManager {
    presets: HashMap<String, DevicePreset>,
}

impl ProfileManager {
    pub fn load() -> Result<Self, String> {
        let mut presets = HashMap::new();
        let dir = fs::read_dir(PROFILES_DIR).map_err(|e| format!("cannot read profiles dir: {e}"))?;
        for entry in dir {
            let entry = entry.map_err(|e| e.to_string())?;
            let path = entry.path();
            if path.extension().and_then(|s| s.to_str()) != Some("json") {
                continue;
            }
            let text = fs::read_to_string(&path).map_err(|e| e.to_string())?;
            let mut preset: DevicePreset = serde_json::from_str(&text).map_err(|e| e.to_string())?;
            preset.preset_id = path.file_stem().and_then(|s| s.to_str()).unwrap_or("").into();
            validate(&preset)?;
            presets.insert(preset.preset_id.clone(), preset);
        }
        Ok(Self { presets })
    }

    pub fn list(&self) -> Vec<&DevicePreset> {
        let mut v: Vec<&DevicePreset> = self.presets.values().collect();
        v.sort_by(|a, b| a.preset_id.cmp(&b.preset_id));
        v
    }

    pub fn get(&self, id: &str) -> Option<&DevicePreset> {
        self.presets.get(id)
    }

    pub fn default_selection(&self) -> Option<ProfileSelection> {
        let p = self.presets.get("pixel_7").or_else(|| self.presets.values().next())?;
        Some(ProfileSelection {
            preset_id: p.preset_id.clone(),
            width: p.display.width,
            height: p.display.height,
            dpi: p.display.dpi,
            refresh_rate: p.display.refresh_hz,
            orientation: p.display.orientation.clone(),
        })
    }

    pub fn apply_to_config(&self, sel: &ProfileSelection) -> Result<InstanceConfig, String> {
        self.get(&sel.preset_id).ok_or("unknown preset")?;
        validate_ranges(sel.width, sel.height, sel.dpi, sel.refresh_rate)?;
        Ok(InstanceConfig {
            mode: "phone".into(),
            resolution_width: sel.width,
            resolution_height: sel.height,
            dpi: sel.dpi,
            refresh_rate: sel.refresh_rate,
            orientation: sel.orientation.clone(),
            proxy_type: "none".into(),
            proxy_host: String::new(),
            proxy_port: 0,
            model_preset: Some(sel.preset_id.clone()),
            ..Default::default()
        })
    }
}

fn validate(p: &DevicePreset) -> Result<(), String> {
    validate_ranges(p.display.width, p.display.height, p.display.dpi, p.display.refresh_hz)
}

fn validate_ranges(w: u32, h: u32, dpi: u32, refresh: u32) -> Result<(), String> {
    if !(WIDTH_RANGE.0..=WIDTH_RANGE.1).contains(&w) {
        return Err(format!("width {w} outside {}-{}", WIDTH_RANGE.0, WIDTH_RANGE.1));
    }
    if !(HEIGHT_RANGE.0..=HEIGHT_RANGE.1).contains(&h) {
        return Err(format!("height {h} outside {}-{}", HEIGHT_RANGE.0, HEIGHT_RANGE.1));
    }
    if !(DPI_RANGE.0..=DPI_RANGE.1).contains(&dpi) {
        return Err(format!("dpi {dpi} outside {}-{}", DPI_RANGE.0, DPI_RANGE.1));
    }
    if !(REFRESH_RANGE.0..=REFRESH_RANGE.1).contains(&refresh) {
        return Err(format!("refresh {refresh} outside {}-{}", REFRESH_RANGE.0, REFRESH_RANGE.1));
    }
    Ok(())
}

pub fn list_profiles() -> Result<Vec<DevicePreset>, String> {
    let mgr = ProfileManager::load()?;
    Ok(mgr.list().into_iter().cloned().collect())
}

pub fn apply_profile(preset_id: String, width: u32, height: u32, dpi: u32, refresh_rate: u32, orientation: String) -> Result<InstanceConfig, String> {
    let mgr = ProfileManager::load()?;
    let sel = ProfileSelection {
        preset_id,
        width, height, dpi,
        refresh_rate,
        orientation,
    };
    mgr.apply_to_config(&sel)
}
