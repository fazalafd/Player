import ctypes
import os
import sys
import unittest

sys.path.insert(0, os.path.normpath(os.path.join(os.path.dirname(__file__), "..")))

from engine.input_translator import (
    INPUT_EVENT_TOUCH,
    INPUT_TOOL_TYPE_FINGER,
    INPUT_TOUCH_ACTION_DOWN,
    INPUT_TOUCH_ACTION_MOVE,
    INPUT_TOUCH_ACTION_UP,
    INPUT_TOUCH_EVENT_SIZE,
    InputEventHeader,
    InputTouchEvent,
    mouse_to_motion_event,
    parse_motion_event,
)


class TestInputTranslator(unittest.TestCase):
    def test_abi_sizes_match_contract(self):
        self.assertEqual(ctypes.sizeof(InputEventHeader), 24)
        self.assertEqual(INPUT_TOUCH_EVENT_SIZE, 80)
        self.assertEqual(ctypes.sizeof(InputTouchEvent), 80)

    def test_tool_type_is_finger(self):
        for action in (INPUT_TOUCH_ACTION_DOWN, INPUT_TOUCH_ACTION_UP, INPUT_TOUCH_ACTION_MOVE):
            ev = parse_motion_event(mouse_to_motion_event(100, 100, action, 1080, 2400))
            self.assertEqual(ev["tool_type"], INPUT_TOOL_TYPE_FINGER)
            self.assertEqual(ev["type"], INPUT_EVENT_TOUCH)

    def test_normalized_coordinates(self):
        ev = parse_motion_event(mouse_to_motion_event(540, 1200, INPUT_TOUCH_ACTION_DOWN, 1080, 2400))
        self.assertAlmostEqual(ev["x"], 0.5, places=4)
        self.assertAlmostEqual(ev["y"], 0.5, places=4)

    def test_coordinates_clamped_to_unit(self):
        ev = parse_motion_event(mouse_to_motion_event(-50, 99999, INPUT_TOUCH_ACTION_DOWN, 1080, 2400))
        self.assertEqual(ev["x"], 0.0)
        self.assertEqual(ev["y"], 1.0)

    def test_pressure_and_size_ranges(self):
        ev = parse_motion_event(mouse_to_motion_event(0, 0, INPUT_TOUCH_ACTION_DOWN, 1080, 2400, pressure=5.0, size=9.0))
        self.assertEqual(ev["pressure"], 1.0)
        self.assertEqual(ev["size"], 1.0)

    def test_round_trip_preserves_fields(self):
        buf = mouse_to_motion_event(
            270, 600, INPUT_TOUCH_ACTION_MOVE, 1080, 2400,
            device_id=7, sequence=42, pointer_id=3, pointer_count=2, button_state=1,
        )
        ev = parse_motion_event(buf)
        self.assertEqual(ev["device_id"], 7)
        self.assertEqual(ev["sequence"], 42)
        self.assertEqual(ev["pointer_id"], 3)
        self.assertEqual(ev["pointer_count"], 2)
        self.assertEqual(len(buf), 80)


if __name__ == "__main__":
    unittest.main()
