#ifndef ANDROID_PLAYER_INPUT_EVENT_H
#define ANDROID_PLAYER_INPUT_EVENT_H

/*
 * input-event.h — input event ABI
 * Lightweight Tabbed Android Player (Phase 0 contract).
 *
 * Flat binary records carried over the daemon IPC. Each record is prefixed
 * by input_event_header; records are packed back-to-back in the stream.
 *
 * All multi-touch events carry tool type INPUT_TOOL_TYPE_FINGER
 * (android.view.MotionEvent.TOOL_TYPE_FINGER).
 */

#include <stddef.h>
#include <stdint.h>

enum input_event_type {
  INPUT_EVENT_TOUCH = 0,
  INPUT_EVENT_GESTURE = 1,
  INPUT_EVENT_KEYBOARD = 2,
  INPUT_EVENT_KEYMAP = 3,
  INPUT_EVENT_SENSOR = 4,
};

enum input_tool_type {
  INPUT_TOOL_TYPE_UNKNOWN = 0,
  INPUT_TOOL_TYPE_FINGER = 1,   /* touch, stylus-emulated-as-finger */
};

enum input_touch_action {
  INPUT_TOUCH_ACTION_DOWN = 0,
  INPUT_TOUCH_ACTION_UP = 1,
  INPUT_TOUCH_ACTION_MOVE = 2,
  INPUT_TOUCH_ACTION_CANCEL = 3,
  INPUT_TOUCH_ACTION_OUTSIDE = 4,
  INPUT_TOUCH_ACTION_POINTER_DOWN = 5,
  INPUT_TOUCH_ACTION_POINTER_UP = 6,
};

enum input_keyboard_action {
  INPUT_KEYBOARD_ACTION_DOWN = 0,
  INPUT_KEYBOARD_ACTION_UP = 1,
  INPUT_KEYBOARD_ACTION_REPEAT = 2,
};

enum input_gesture_type {
  INPUT_GESTURE_TAP = 0,
  INPUT_GESTURE_DOUBLE_TAP = 1,
  INPUT_GESTURE_LONG_PRESS = 2,
  INPUT_GESTURE_SWIPE = 3,
  INPUT_GESTURE_PINCH = 4,
  INPUT_GESTURE_ROTATE = 5,
};

enum input_sensor_type {
  INPUT_SENSOR_ACCELEROMETER = 0,
  INPUT_SENSOR_GYROSCOPE = 1,
  INPUT_SENSOR_MAGNETIC_FIELD = 2,
  INPUT_SENSOR_LIGHT = 3,
  INPUT_SENSOR_PROXIMITY = 4,
};

struct input_event_header {
  uint32_t type;          /* enum input_event_type */
  uint32_t size;          /* total record size in bytes, including this header */
  uint64_t timestamp_ns;  /* CLOCK_MONOTONIC */
  uint32_t device_id;
  uint32_t sequence;      /* per-device monotonic sequence */
};

/* Multi-touch record. tool_type must be INPUT_TOOL_TYPE_FINGER. */
struct input_touch_event {
  struct input_event_header hdr;
  int32_t action;         /* enum input_touch_action */
  int32_t tool_type;      /* must equal INPUT_TOOL_TYPE_FINGER */
  int32_t pointer_id;
  int32_t pointer_count;
  int32_t button_state;
  float x;                /* normalized 0.0..1.0 */
  float y;
  float pressure;         /* 0.0..1.0 */
  float size;             /* 0.0..1.0 */
  float major;            /* major axis diameter */
  float minor;            /* minor axis diameter */
  float orientation;      /* radians */
  uint32_t pad;
};

/* Aggregated gesture record. */
struct input_gesture_event {
  struct input_event_header hdr;
  int32_t gesture_type;   /* enum input_gesture_type */
  int32_t pointer_count;
  float x;                /* normalized 0.0..1.0 */
  float y;
  float dx;               /* delta x since last gesture update */
  float dy;
  float scale;            /* pinch scale factor (1.0 = neutral) */
  float rotation;         /* radians */
  uint32_t flags;
  uint32_t pad;
};

#define INPUT_KEYBOARD_MAX_KEYS 16

/* Keyboard record. */
struct input_keyboard_event {
  struct input_event_header hdr;
  int32_t action;         /* enum input_keyboard_action */
  int32_t key_code;       /* android keycode */
  int32_t scan_code;
  int32_t meta_state;     /* shift / ctrl / alt / meta modifiers */
  int32_t repeat_count;
  uint32_t pad;
  uint8_t key_states[INPUT_KEYBOARD_MAX_KEYS]; /* bitmap of pressed keys */
};

/* Keymap update record; (scan_code, key_code) entry pairs follow the record. */
struct input_keymap_event {
  struct input_event_header hdr;
  int32_t device_id;
  int32_t map_size;       /* number of (scan_code, key_code) pairs after record */
  uint32_t pad;
};

/* Sensor record. */
struct input_sensor_event {
  struct input_event_header hdr;
  int32_t sensor_type;    /* enum input_sensor_type */
  int32_t vendor;
  int32_t handle;
  float values[16];       /* sensor-specific values */
};

/* Union for stack-based decoding of any record type. */
union input_event {
  struct input_event_header hdr;
  struct input_touch_event touch;
  struct input_gesture_event gesture;
  struct input_keyboard_event keyboard;
  struct input_keymap_event keymap;
  struct input_sensor_event sensor;
};

/* Largest record; bounds-check input streams against this. */
#define INPUT_EVENT_MAX_SIZE sizeof(struct input_sensor_event)

/* Compile-time layout guarantees (header only when assertions are enabled). */
#ifdef ANDROID_PLAYER_INPUT_STATIC_ASSERT
#include <assert.h>
_Static_assert(sizeof(struct input_event_header) == 24,
               "input_event_header must stay 24 bytes");
_Static_assert(sizeof(struct input_touch_event) == 80,
               "input_touch_event must stay 80 bytes");
_Static_assert(sizeof(struct input_gesture_event) == 64,
               "input_gesture_event must stay 64 bytes");
_Static_assert(sizeof(struct input_keyboard_event) == 64,
               "input_keyboard_event must stay 64 bytes");
_Static_assert(sizeof(struct input_keymap_event) == 40,
               "input_keymap_event must stay 40 bytes");
_Static_assert(sizeof(struct input_sensor_event) == 104,
               "input_sensor_event must stay 104 bytes");
_Static_assert(sizeof(union input_event) == 104,
               "input_event union must stay 104 bytes");
_Static_assert(_Alignof(union input_event) == 8,
               "input_event union must be 8-byte aligned");
#endif

#endif /* ANDROID_PLAYER_INPUT_EVENT_H */
