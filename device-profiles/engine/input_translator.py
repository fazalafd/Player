"""Mouse -> MotionEvent translation.

Produces input-touch-event records matching contracts/abi/input-event.h
(80-byte packed record) with tool_type locked to INPUT_TOOL_TYPE_FINGER, so the
host mouse is indistinguishable from a finger touch to the Android input stack.
"""

from __future__ import annotations

import ctypes
import time
from typing import Any

INPUT_EVENT_TOUCH = 0
INPUT_TOUCH_ACTION_DOWN = 0
INPUT_TOUCH_ACTION_UP = 1
INPUT_TOUCH_ACTION_MOVE = 2
INPUT_TOUCH_ACTION_CANCEL = 3
INPUT_TOUCH_ACTION_OUTSIDE = 4
INPUT_TOUCH_ACTION_POINTER_DOWN = 5
INPUT_TOUCH_ACTION_POINTER_UP = 6

INPUT_TOOL_TYPE_UNKNOWN = 0
INPUT_TOOL_TYPE_FINGER = 1

INPUT_TOUCH_EVENT_SIZE = 80


class InputEventHeader(ctypes.Structure):
    _fields_ = [
        ("type", ctypes.c_uint32),
        ("size", ctypes.c_uint32),
        ("timestamp_ns", ctypes.c_uint64),
        ("device_id", ctypes.c_uint32),
        ("sequence", ctypes.c_uint32),
    ]


class InputTouchEvent(ctypes.Structure):
    _fields_ = [
        ("hdr", InputEventHeader),
        ("action", ctypes.c_int32),
        ("tool_type", ctypes.c_int32),
        ("pointer_id", ctypes.c_int32),
        ("pointer_count", ctypes.c_int32),
        ("button_state", ctypes.c_int32),
        ("x", ctypes.c_float),
        ("y", ctypes.c_float),
        ("pressure", ctypes.c_float),
        ("size", ctypes.c_float),
        ("major", ctypes.c_float),
        ("minor", ctypes.c_float),
        ("orientation", ctypes.c_float),
        ("pad", ctypes.c_uint32),
    ]


assert ctypes.sizeof(InputEventHeader) == 24, "header must match C ABI (24 bytes)"
assert ctypes.sizeof(InputTouchEvent) == 80, "touch event must match C ABI (80 bytes)"


def _clamp(value: float, lo: float, hi: float) -> float:
    return max(lo, min(hi, value))


def mouse_to_motion_event(
    x_px: float,
    y_px: float,
    action: int = INPUT_TOUCH_ACTION_DOWN,
    width: int = 1080,
    height: int = 2400,
    pressure: float = 1.0,
    size: float = 1.0,
    major: float = 8.0,
    minor: float = 8.0,
    orientation: float = 0.0,
    device_id: int = 1,
    sequence: int = 0,
    timestamp_ns: int | None = None,
    pointer_id: int = 0,
    pointer_count: int = 1,
    button_state: int = 1,
) -> bytes:
    """Translate a mouse event at (x_px, y_px) into an 80-byte input_touch_event
    record with normalized coordinates (0.0..1.0) and TOOL_TYPE_FINGER."""
    ev = InputTouchEvent()
    ev.hdr.type = INPUT_EVENT_TOUCH
    ev.hdr.size = INPUT_TOUCH_EVENT_SIZE
    ev.hdr.timestamp_ns = int(timestamp_ns if timestamp_ns is not None else time.time_ns())
    ev.hdr.device_id = device_id
    ev.hdr.sequence = sequence
    ev.action = action
    ev.tool_type = INPUT_TOOL_TYPE_FINGER
    ev.pointer_id = pointer_id
    ev.pointer_count = pointer_count
    ev.button_state = button_state
    ev.x = _clamp(x_px / width, 0.0, 1.0) if width else 0.0
    ev.y = _clamp(y_px / height, 0.0, 1.0) if height else 0.0
    ev.pressure = _clamp(pressure, 0.0, 1.0)
    ev.size = _clamp(size, 0.0, 1.0)
    ev.major = major
    ev.minor = minor
    ev.orientation = orientation
    ev.pad = 0
    return bytes(ev)


def parse_motion_event(buf: bytes) -> dict[str, Any]:
    """Decode an 80-byte input_touch_event record back into a dict."""
    if len(buf) != INPUT_TOUCH_EVENT_SIZE:
        raise ValueError(f"motion event must be {INPUT_TOUCH_EVENT_SIZE} bytes, got {len(buf)}")
    ev = InputTouchEvent.from_buffer_copy(buf)
    return {
        "type": ev.hdr.type,
        "size": ev.hdr.size,
        "timestamp_ns": ev.hdr.timestamp_ns,
        "device_id": ev.hdr.device_id,
        "sequence": ev.hdr.sequence,
        "action": ev.action,
        "tool_type": ev.tool_type,
        "pointer_id": ev.pointer_id,
        "pointer_count": ev.pointer_count,
        "button_state": ev.button_state,
        "x": ev.x,
        "y": ev.y,
        "pressure": ev.pressure,
        "size": ev.size,
        "major": ev.major,
        "minor": ev.minor,
        "orientation": ev.orientation,
    }
