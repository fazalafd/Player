//! FFI mirror of contracts/abi/input-event.h (input event ABI).
//! All multi-touch records use tool type INPUT_TOOL_TYPE_FINGER.

#[repr(C)]
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum input_event_type {
    Touch = 0,
    Gesture = 1,
    Keyboard = 2,
    Keymap = 3,
    Sensor = 4,
}

#[repr(C)]
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum input_tool_type {
    Unknown = 0,
    Finger = 1,
}

#[repr(C)]
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum input_touch_action {
    Down = 0,
    Up = 1,
    Move = 2,
    Cancel = 3,
    Outside = 4,
    PointerDown = 5,
    PointerUp = 6,
}

#[repr(C)]
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum input_keyboard_action {
    Down = 0,
    Up = 1,
    Repeat = 2,
}

#[repr(C)]
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum input_gesture_type {
    Tap = 0,
    DoubleTap = 1,
    LongPress = 2,
    Swipe = 3,
    Pinch = 4,
    Rotate = 5,
}

#[repr(C)]
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum input_sensor_type {
    Accelerometer = 0,
    Gyroscope = 1,
    MagneticField = 2,
    Light = 3,
    Proximity = 4,
}

#[repr(C)]
#[derive(Debug, Clone, Copy)]
pub struct input_event_header {
    pub r#type: u32,
    pub size: u32,
    pub timestamp_ns: u64,
    pub device_id: u32,
    pub sequence: u32,
}

#[repr(C)]
#[derive(Debug, Clone, Copy)]
pub struct input_touch_event {
    pub hdr: input_event_header,
    pub action: i32,
    pub tool_type: i32,
    pub pointer_id: i32,
    pub pointer_count: i32,
    pub button_state: i32,
    pub x: f32,
    pub y: f32,
    pub pressure: f32,
    pub size: f32,
    pub major: f32,
    pub minor: f32,
    pub orientation: f32,
    pub pad: u32,
}

#[repr(C)]
#[derive(Debug, Clone, Copy)]
pub struct input_gesture_event {
    pub hdr: input_event_header,
    pub gesture_type: i32,
    pub pointer_count: i32,
    pub x: f32,
    pub y: f32,
    pub dx: f32,
    pub dy: f32,
    pub scale: f32,
    pub rotation: f32,
    pub flags: u32,
    pub pad: u32,
}

pub const INPUT_KEYBOARD_MAX_KEYS: usize = 16;

#[repr(C)]
#[derive(Debug, Clone, Copy)]
pub struct input_keyboard_event {
    pub hdr: input_event_header,
    pub action: i32,
    pub key_code: i32,
    pub scan_code: i32,
    pub meta_state: i32,
    pub repeat_count: i32,
    pub pad: u32,
    pub key_states: [u8; INPUT_KEYBOARD_MAX_KEYS],
}

#[repr(C)]
#[derive(Debug, Clone, Copy)]
pub struct input_keymap_event {
    pub hdr: input_event_header,
    pub device_id: i32,
    pub map_size: i32,
    pub pad: u32,
}

#[repr(C)]
#[derive(Debug, Clone, Copy)]
pub struct input_sensor_event {
    pub hdr: input_event_header,
    pub sensor_type: i32,
    pub vendor: i32,
    pub handle: i32,
    pub values: [f32; 16],
}

#[repr(C)]
pub union input_event {
    pub hdr: input_event_header,
    pub touch: input_touch_event,
    pub gesture: input_gesture_event,
    pub keyboard: input_keyboard_event,
    pub keymap: input_keymap_event,
    pub sensor: input_sensor_event,
}

impl core::fmt::Debug for input_event {
    fn fmt(&self, f: &mut core::fmt::Formatter<'_>) -> core::fmt::Result {
        // Reading the shared header is always safe; variant data is interpreted by caller.
        f.debug_struct("input_event").field("hdr", unsafe { &self.hdr }).finish()
    }
}

pub const INPUT_EVENT_MAX_SIZE: usize = core::mem::size_of::<input_sensor_event>();

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn layout_matches_c_abi() {
        assert_eq!(core::mem::size_of::<input_event_header>(), 24);
        assert_eq!(core::mem::size_of::<input_touch_event>(), 80);
        assert_eq!(core::mem::size_of::<input_gesture_event>(), 64);
        assert_eq!(core::mem::size_of::<input_keyboard_event>(), 64);
        assert_eq!(core::mem::size_of::<input_keymap_event>(), 40);
        assert_eq!(core::mem::size_of::<input_sensor_event>(), 104);
        assert_eq!(core::mem::size_of::<input_event>(), 104);
        assert_eq!(core::mem::align_of::<input_event>(), 8);
    }
}
