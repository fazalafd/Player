import os
import sys
import unittest

sys.path.insert(0, os.path.normpath(os.path.join(os.path.dirname(__file__), "..")))

from engine.identity import generate_identity, identity_is_coherent
from engine.presets import list_presets


class TestIdentity(unittest.TestCase):
    def test_coherent_for_all_presets(self):
        for preset in list_presets():
            ident = generate_identity(preset, "inst_001")
            problems = identity_is_coherent(preset, ident)
            self.assertEqual(problems, [], f"{preset['id']}: {problems}")

    def test_stable_across_regeneration(self):
        preset = next(p for p in list_presets() if p["id"] == "pixel_8")
        a = generate_identity(preset, "inst_001")
        b = generate_identity(preset, "inst_001")
        self.assertEqual(a, b)

    def test_unique_per_instance(self):
        preset = next(p for p in list_presets() if p["id"] == "pixel_8")
        a = generate_identity(preset, "inst_001")
        b = generate_identity(preset, "inst_002")
        self.assertNotEqual(a["android_id"], b["android_id"])
        self.assertNotEqual(a["mac_wifi"], b["mac_wifi"])
        self.assertNotEqual(a["serial"], b["serial"])
        self.assertNotEqual(a["fingerprint"], b["fingerprint"])

    def test_fields_present_and_formatted(self):
        preset = next(p for p in list_presets() if p["id"] == "samsung_s24")
        ident = generate_identity(preset, "inst_abc")
        self.assertEqual(len(ident["android_id"]), 16)
        self.assertTrue(all(c in "0123456789abcdef" for c in ident["android_id"]))
        # locally administered (bit1 set) + unicast (bit0 clear)
        first = int(ident["mac_wifi"].split(":")[0], 16)
        self.assertEqual(first & 0x01, 0)
        self.assertEqual(first & 0x02, 0x02)
        self.assertEqual(len(ident["serial"]), len("SAMS") + 12)
        self.assertIn("samsung", ident["fingerprint"])
        self.assertIn("e1q", ident["fingerprint"])
        self.assertEqual(ident["build_props"]["ro.product.cpu.abi"], "arm64-v8a")
        self.assertEqual(ident["build_props"]["ro.serialno"], ident["serial"])

    def test_distinct_macs(self):
        preset = next(p for p in list_presets() if p["id"] == "pixel_8")
        ident = generate_identity(preset, "inst_x")
        self.assertNotEqual(ident["mac_wifi"], ident["mac_bt"])


if __name__ == "__main__":
    unittest.main()
