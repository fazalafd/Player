import json
import os
import shutil
import sys
import unittest

sys.path.insert(0, os.path.normpath(os.path.join(os.path.dirname(__file__), "..")))

from engine.presets import load_preset
from engine.sync import (
    HOST_UI_DIR,
    GPU_BRIDGE_DIR,
    SyncPlanner,
    apply_sync,
    verify_sync,
)


class TestSync(unittest.TestCase):
    def setUp(self):
        self.preset = load_preset("pixel_8")
        self.instance = "test_instance_sync"
        # ensure clean state
        for dir_path in (GPU_BRIDGE_DIR, HOST_UI_DIR):
            if os.path.isdir(dir_path):
                shutil.rmtree(dir_path)
            os.makedirs(dir_path, exist_ok=True)

    def tearDown(self):
        for dir_path in (GPU_BRIDGE_DIR, HOST_UI_DIR):
            if os.path.isdir(dir_path):
                shutil.rmtree(dir_path)

    def test_plan_has_all_targets(self):
        plan = SyncPlanner(self.preset).plan(self.instance)
        targets = {p["target"] for p in plan}
        self.assertEqual(targets, {"android_wm", "gpu_bridge", "host_ui"})
        self.assertEqual(len(plan), 4)

    def test_dry_run_writes_nothing(self):
        result = apply_sync(self.preset, self.instance, dry_run=True)
        self.assertTrue(result.all_ok)
        self.assertTrue(all(a.simulated for a in result.actions if a.target == "android_wm"))
        self.assertFalse(os.path.exists(os.path.join(GPU_BRIDGE_DIR, f"{self.instance}.json")))

    def test_apply_writes_and_verifies_state(self):
        result = apply_sync(self.preset, self.instance, dry_run=False)
        self.assertTrue(result.all_ok, [a.error for a in result.actions])
        self.assertTrue(os.path.exists(os.path.join(GPU_BRIDGE_DIR, f"{self.instance}.json")))
        self.assertTrue(os.path.exists(os.path.join(HOST_UI_DIR, f"{self.instance}.json")))

        ok, problems = verify_sync(self.preset, self.instance)
        self.assertTrue(ok, problems)

        with open(os.path.join(GPU_BRIDGE_DIR, f"{self.instance}.json")) as fh:
            gpu = json.load(fh)
        self.assertEqual(gpu["width"], 1080)
        self.assertEqual(gpu["height"], 2400)
        self.assertEqual(gpu["dpi"], 480)
        self.assertEqual(gpu["refresh_hz"], 120)
        self.assertEqual(gpu["format"], "RGBA8888")

        with open(os.path.join(HOST_UI_DIR, f"{self.instance}.json")) as fh:
            ui = json.load(fh)
        self.assertEqual(ui["viewport"], {"width": 1080, "height": 2400})
        self.assertEqual(ui["device_pixel_ratio"], 3.0)
        self.assertTrue(ui["touch"])
        self.assertEqual(ui["tool_type"], "finger")

    def test_wm_commands_use_preset_geometry(self):
        plan = SyncPlanner(self.preset).plan(self.instance)
        wm = [p["command"] for p in plan if p["target"] == "android_wm"]
        self.assertIn(["adb", "shell", "wm", "size", "1080x2400"], wm)
        self.assertIn(["adb", "shell", "wm", "density", "480"], wm)


if __name__ == "__main__":
    unittest.main()
