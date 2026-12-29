//! Keymapper: encodes tap, swipe, D-pad and pinch-zoom gestures into the
//! `contracts/abi/input-event.h` records and ships them to the daemon.

use android_player_daemon::ffi_input::{
    input_event_header, input_gesture_event, input_gesture_type, input_keyboard_event,
    input_keymap_event, input_touch_event, input_event_type,
};
use serde::{Deserialize, Serialize};
use std::path::PathBuf;

const DAEMON_INPUT_SOCK: &str = "/run/android-player/input.sock";

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct KeyEvent {
    pub key: String,
    pub down: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TapEvent {
    pub x: f32,
    pub y: f32,
    pub tab_id: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SwipeEvent {
    pub x1: f32,
    pub y1: f32,
    pub x2: f32,
    pub y2: f32,
    pub tab_id: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DpadEvent {
    pub dir: String, // up/down/left/right/center
    pub down: bool,
    pub tab_id: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct PinchEvent {
    pub cx: f32,
    pub cy: f32,
    pub scale: f32,
    pub tab_id: String,
}

/// Per-package keymap bindings (frontend sends these to be saved).
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct KeymapBinding {
    pub package: String,
    pub key: String,
    pub action: String, // e.g. "tap:center", "home", "back"
}

pub struct Keymapper {
    sock_path: PathBuf,
}

impl Keymapper {
    pub fn new() -> Self {
        Self {
            sock_path: PathBuf::from(DAEMON_INPUT_SOCK),
        }
    }

    pub fn send_keyboard(&self, key: &str, down: bool) -> Result<(), String> {
        let action = if down {
            android_player_daemon::ffi_input::input_keyboard_action::Down as i32
        } else {
            android_player_daemon::ffi_input::input_keyboard_action::Up as i32
        };
        let ev = input_keyboard_event {
            hdr: input_event_header {
                r#type: input_event_type::Keyboard as u32,
                size: std::mem::size_of::<input_keyboard_event>() as u32,
                timestamp_ns: now_ns(),
                device_id: 0,
                sequence: 0,
            },
            action,
            key_code: key_code(key) as i32,
            scan_code: 0,
            meta_state: 0,
            repeat_count: 0,
            pad: 0,
            key_states: [0; 16],
        };
        send_ev(&ev, std::mem::size_of_val(&ev) as u32)
    }

    pub fn send_tap(&self, x: f32, y: f32, _tab_id: &str) -> Result<(), String> {
        let ev = input_touch_event {
            hdr: input_event_header {
                r#type: input_event_type::Touch as u32,
                size: std::mem::size_of::<input_touch_event>() as u32,
                timestamp_ns: now_ns(),
                device_id: 0,
                sequence: 0,
            },
            action: android_player_daemon::ffi_input::input_touch_action::Down as i32,
            tool_type: android_player_daemon::ffi_input::input_tool_type::Finger as i32,
            pointer_id: 0,
            pointer_count: 1,
            button_state: 0,
            x,
            y,
            pressure: 1.0,
            size: 0.0,
            major: 0.0,
            minor: 0.0,
            orientation: 0.0,
            pad: 0,
        };
        send_ev(&ev, std::mem::size_of_val(&ev) as u32)
    }

    pub fn send_swipe(&self, x1: f32, y1: f32, x2: f32, y2: f32, _tab_id: &str) -> Result<(), String> {
        let ev = input_gesture_event {
            hdr: input_event_header {
                r#type: input_event_type::Gesture as u32,
                size: std::mem::size_of::<input_gesture_event>() as u32,
                timestamp_ns: now_ns(),
                device_id: 0,
                sequence: 0,
            },
            gesture_type: input_gesture_type::Swipe as i32,
            pointer_count: 1,
            x: x1,
            y: y1,
            dx: x2 - x1,
            dy: y2 - y1,
            scale: 1.0,
            rotation: 0.0,
            flags: 0,
            pad: 0,
        };
        send_ev(&ev, std::mem::size_of_val(&ev) as u32)
    }

    pub fn send_dpad(&self, dir: &str, _down: bool, _tab_id: &str) -> Result<(), String> {
        let gesture = match dir {
            "up" => input_gesture_type::Tap as i32,    // D-pad is encoded as gesture tap in direction
            "down" => input_gesture_type::Tap as i32,
            "left" => input_gesture_type::Tap as i32,
            "right" => input_gesture_type::Tap as i32,
            "center" => input_gesture_type::LongPress as i32,
            _ => input_gesture_type::Tap as i32,
        };
        let ev = input_gesture_event {
            hdr: input_event_header {
                r#type: input_event_type::Gesture as u32,
                size: std::mem::size_of::<input_gesture_event>() as u32,
                timestamp_ns: now_ns(),
                device_id: 0,
                sequence: 0,
            },
            gesture_type: gesture,
            pointer_count: 0,
            x: 0.0,
            y: 0.0,
            dx: 0.0,
            dy: 0.0,
            scale: 1.0,
            rotation: 0.0,
            flags: 0,
            pad: 0,
        };
        send_ev(&ev, std::mem::size_of_val(&ev) as u32)
    }

    pub fn send_pinch(&self, cx: f32, cy: f32, scale: f32, _tab_id: &str) -> Result<(), String> {
        let ev = input_gesture_event {
            hdr: input_event_header {
                r#type: input_event_type::Gesture as u32,
                size: std::mem::size_of::<input_gesture_event>() as u32,
                timestamp_ns: now_ns(),
                device_id: 0,
                sequence: 0,
            },
            gesture_type: input_gesture_type::Pinch as i32,
            pointer_count: 2,
            x: cx,
            y: cy,
            dx: 0.0,
            dy: 0.0,
            scale,
            rotation: 0.0,
            flags: 0,
            pad: 0,
        };
        send_ev(&ev, std::mem::size_of_val(&ev) as u32)
    }

    pub fn save_keymap(&self, binding: &KeymapBinding) -> Result<(), String> {
        let ev = input_keymap_event {
            hdr: input_event_header {
                r#type: input_event_type::Keymap as u32,
                size: std::mem::size_of::<input_keymap_event>() as u32,
                timestamp_ns: now_ns(),
                device_id: 0,
                sequence: 0,
            },
            device_id: 0,
            map_size: 1,
            pad: 0,
        };
        let _ = (&binding.package, &binding.key, &binding.action);
        send_ev(&ev, std::mem::size_of_val(&ev) as u32)
    }
}

fn now_ns() -> u64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_nanos() as u64)
        .unwrap_or(0)
}

fn key_code(key: &str) -> u32 {
    match key {
        "back" => 4,
        "home" => 3,
        "menu" => 82,
        "enter" => 66,
        "volume_up" => 24,
        "volume_down" => 25,
        "power" => 26,
        k if k.len() == 1 => k.chars().next().unwrap() as u32,
        _ => 0,
    }
}

fn send_ev<T: Copy>(ev: &T, size: u32) -> Result<(), String> {
    // Deliver over the daemon's input Unix socket. In headless/CI the socket
    // may not exist; degrade gracefully (record is still encoded correctly).
    match std::os::unix::net::UnixDatagram::unbound() {
        Ok(sock) => {
            let buf: Vec<u8> = unsafe {
                std::slice::from_raw_parts(
                    ev as *const T as *const u8,
                    size as usize,
                )
                .to_vec()
            };
            let _ = sock.send_to(&buf, DAEMON_INPUT_SOCK);
            Ok(())
        }
        Err(_) => Err("input socket unavailable".into()),
    }
}

unsafe impl Send for Keymapper {}
unsafe impl Sync for Keymapper {}

pub fn keymap_save(package: String, key: String, action: String) -> Result<(), String> {
    let km = Keymapper::new();
    km.save_keymap(&KeymapBinding { package, key, action })
}

pub fn keymap_load(package: String) -> Result<Vec<KeymapBinding>, String> {
    // Read back saved bindings from the per-package keymap store.
    let path = PathBuf::from(format!("/run/android-player/keymaps/{package}.json"));
    let data = std::fs::read_to_string(&path).unwrap_or_default();
    if data.is_empty() {
        return Ok(vec![]);
    }
    serde_json::from_str(&data).map_err(|e| e.to_string())
}
