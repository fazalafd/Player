import os
import sys
import unittest

sys.path.insert(0, os.path.normpath(os.path.join(os.path.dirname(__file__), "..")))

from engine.presets import (
    CONTRACT_EXAMPLE_PATH,
    contract_example_matches_preset,
    list_presets,
    load_preset,
)
from engine import PresetError


class TestPresets(unittest.TestCase):
    def test_all_presets_load_and_validate(self):
        presets = list_presets()
        self.assertGreaterEqual(len(presets), 4)
        ids = {p["id"] for p in presets}
        self.assertIn("pixel_8", ids)
        self.assertIn("samsung_s24", ids)
        self.assertIn("pixel_7", ids)

    def test_verified_specs(self):
        p8 = load_preset("pixel_8")
        self.assertEqual((p8["display"]["width"], p8["display"]["height"]), (1080, 2400))
        self.assertEqual(p8["display"]["dpi"], 480)
        self.assertEqual(p8["display"]["refresh_hz"], 120)

        s24 = load_preset("samsung_s24")
        self.assertEqual((s24["display"]["width"], s24["display"]["height"]), (1080, 2340))
        self.assertEqual(s24["display"]["dpi"], 480)
        self.assertEqual(s24["display"]["refresh_hz"], 120)

        p7 = load_preset("pixel_7")
        self.assertEqual((p7["display"]["width"], p7["display"]["height"]), (1080, 2400))
        self.assertEqual(p7["display"]["dpi"], 480)
        self.assertEqual(p7["display"]["refresh_hz"], 90)

    def test_contract_ranges_respected(self):
        for preset in list_presets():
            d = preset["display"]
            self.assertGreaterEqual(d["width"], 16)
            self.assertLessEqual(d["width"], 7680)
            self.assertGreaterEqual(d["height"], 16)
            self.assertLessEqual(d["height"], 4320)
            self.assertGreaterEqual(d["dpi"], 40)
            self.assertLessEqual(d["dpi"], 640)
            self.assertGreaterEqual(d["refresh_hz"], 10)
            self.assertLessEqual(d["refresh_hz"], 240)

    def test_unknown_preset_raises(self):
        with self.assertRaises(PresetError):
            load_preset("does_not_exist")

    def test_contract_example_conforms_to_pixel7(self):
        # Phase 0 contract example must validate against instance-config schema
        # and match the pixel_7 preset on resolution/DPI/refresh/orientation.
        self.assertTrue(
            os.path.exists(CONTRACT_EXAMPLE_PATH),
            "contract example missing",
        )
        self.assertTrue(contract_example_matches_preset("pixel_7"))


if __name__ == "__main__":
    unittest.main()
