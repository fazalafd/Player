"""Android Player device profile and identity consistency engine (Agent 8).

Exposes preset loading/validation, deterministic device identity generation,
resolution/DPI sync across Android/gpu-bridge/host-ui, mouse-to-MotionEvent
translation (TOOL_TYPE_FINGER), and locale/timezone sync hooks keyed on the
proxy exit IP country (Agent 5 coordination).
"""

__version__ = "1.0.0"

from .presets import PresetError, load_preset, list_presets, validate_preset
from .identity import generate_identity
from .sync import SyncPlanner, apply_sync, verify_sync
from .input_translator import (
    INPUT_TOOL_TYPE_FINGER,
    INPUT_TOUCH_ACTION_DOWN,
    INPUT_TOUCH_ACTION_UP,
    INPUT_TOUCH_ACTION_MOVE,
    mouse_to_motion_event,
    parse_motion_event,
)
from .locale_sync import COUNTRY_LOCALE, apply_locale, on_proxy_exit_ip, resolve_locale

__all__ = [
    "__version__",
    "PresetError",
    "load_preset",
    "list_presets",
    "validate_preset",
    "generate_identity",
    "SyncPlanner",
    "apply_sync",
    "verify_sync",
    "INPUT_TOOL_TYPE_FINGER",
    "INPUT_TOUCH_ACTION_DOWN",
    "INPUT_TOUCH_ACTION_UP",
    "INPUT_TOUCH_ACTION_MOVE",
    "mouse_to_motion_event",
    "parse_motion_event",
    "COUNTRY_LOCALE",
    "apply_locale",
    "on_proxy_exit_ip",
    "resolve_locale",
]
