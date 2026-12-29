// TypeScript mirror of contracts/abi/display-shm.h and contracts/abi/input-event.h.
// Field names and numeric tags match the C ABI headers exactly.

export enum ShmFrameFormat {
  Invalid = 0,
  Rgba8888 = 1,
  Rgbx8888 = 2,
  Nv12 = 3,
  Yuv420 = 4,
}

export const SHM_MAGIC = 0x41504453;
export const SHM_VERSION = 1;
export const SHM_MAX_SLOTS = 64;

export interface ShmFrameHeader {
  width: number;
  height: number;
  stride: number;
  format: ShmFrameFormat;
  fence_fd: number;
  pad0: number;
  seq: number;
  timestamp_ns: number;
  dma_buf_id: number;
  dma_buf_offset: number;
  dma_buf_size: number;
  flags: number;
}

export interface ShmRing {
  magic: number;
  version: number;
  slot_count: number;
  slot_stride: number;
  head: number;
  tail: number;
  head_seq: number;
  tail_seq: number;
  flags: number;
  pad: number[];
}

export interface ShmDmaBufExport {
  fd: number;
  pad0: number;
  size: number;
  offset: number;
  format: number;
  stride: number;
  width: number;
  height: number;
}

export enum InputEventType {
  Touch = 0,
  Gesture = 1,
  Keyboard = 2,
  Keymap = 3,
  Sensor = 4,
}

export enum InputToolType {
  Unknown = 0,
  Finger = 1, // TOOL_TYPE_FINGER for all multi-touch events
}

export enum InputTouchAction {
  Down = 0,
  Up = 1,
  Move = 2,
  Cancel = 3,
  Outside = 4,
  PointerDown = 5,
  PointerUp = 6,
}

export enum InputKeyboardAction {
  Down = 0,
  Up = 1,
  Repeat = 2,
}

export enum InputGestureType {
  Tap = 0,
  DoubleTap = 1,
  LongPress = 2,
  Swipe = 3,
  Pinch = 4,
  Rotate = 5,
}

export enum InputSensorType {
  Accelerometer = 0,
  Gyroscope = 1,
  MagneticField = 2,
  Light = 3,
  Proximity = 4,
}

export const INPUT_KEYBOARD_MAX_KEYS = 16;
export const INPUT_EVENT_MAX_SIZE = 104;

export interface InputEventHeader {
  type: InputEventType;
  size: number;
  timestamp_ns: number;
  device_id: number;
  sequence: number;
}

export interface InputTouchEvent {
  hdr: InputEventHeader;
  action: InputTouchAction;
  tool_type: InputToolType; // must be InputToolType.Finger
  pointer_id: number;
  pointer_count: number;
  button_state: number;
  x: number;
  y: number;
  pressure: number;
  size: number;
  major: number;
  minor: number;
  orientation: number;
  pad: number;
}

export interface InputGestureEvent {
  hdr: InputEventHeader;
  gesture_type: InputGestureType;
  pointer_count: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  scale: number;
  rotation: number;
  flags: number;
  pad: number;
}

export interface InputKeyboardEvent {
  hdr: InputEventHeader;
  action: InputKeyboardAction;
  key_code: number;
  scan_code: number;
  meta_state: number;
  repeat_count: number;
  pad: number;
  key_states: number[];
}

export interface InputKeymapEvent {
  hdr: InputEventHeader;
  device_id: number;
  map_size: number;
  pad: number;
}

export interface InputSensorEvent {
  hdr: InputEventHeader;
  sensor_type: InputSensorType;
  vendor: number;
  handle: number;
  values: number[];
}

export type InputEvent =
  | InputTouchEvent
  | InputGestureEvent
  | InputKeyboardEvent
  | InputKeymapEvent
  | InputSensorEvent;
