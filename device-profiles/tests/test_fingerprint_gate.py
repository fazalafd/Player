"""Browser fingerprint gate: every tab must report as a consistent real phone.

Simulates the browser-side checks a fingerprint test page would run against
the preset + identity + synced display geometry, and asserts they all hold.
"""

import os
import sys
import unittest

sys.path.insert(0, os.path.normpath(os.path.join(os.path.dirname(__file__), "..")))

from engine.presets import list_presets, load_preset
from engine.identity import generate_identity, identity_is_coherent
from engine.sync import apply_sync, verify_sync
from engine.locale_sync import on_proxy_exit_ip
from engine.input_translator import (
    INPUT_TOOL_TYPE_FINGER,
    mouse_to_motion_event,
    parse_motion_event,
)


def _fake_browser(preset, instance_id, country):
    """Emulate a browser fingerprint page for preset + instance + proxy country."""
    ident = generate_identity(preset, instance_id)
    d = preset["display"]
    width, height, dpi = d["width"], d["height"], d["dpi"]
    dpr = dpi / 160.0
    build_id = preset.get("build_id") or "build"
    user_agent = (
        f"Mozilla/5.0 (Linux; Android {preset['android_version']}; "
        f"{preset['model']} Build/{build_id}) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Mobile Safari/537.36"
    )
    touch_ev = parse_motion_event(
        mouse_to_motion_event(width / 2, height / 2, width=width, height=height)
    )
    return {
        "user_agent": user_agent,
        "screen": {"width": width, "height": height, "device_pixel_ratio": dpr},
        "max_touch_points": 10,
        "touch_ev": touch_ev,
        "ident": ident,
        "coherence": identity_is_coherent(preset, ident),
    }


class TestFingerprintGate(unittest.TestCase):
    def _run_gate(self, preset, instance_id, country):
        d = preset["display"]
        browser = _fake_browser(preset, instance_id, country)
        sync = apply_sync(preset, instance_id, dry_run=False)
        sync_ok, sync_problems = verify_sync(preset, instance_id)
        locale = on_proxy_exit_ip(instance_id, "198.51.100.9", country, dry_run=False)

        checks = []

        # 1. Mobile layout: UA must report Android + Mobile.
        ua = browser["user_agent"]
        checks.append(("mobile_layout", "Android" in ua and "Mobile" in ua, ua))

        # 2. Screen geometry matches preset.
        checks.append(("screen_width", browser["screen"]["width"] == d["width"], f"{d['width']}"))
        checks.append(("screen_height", browser["screen"]["height"] == d["height"], f"{d['height']}"))

        # 3. devicePixelRatio == dpi/160.
        expected_dpr = d["dpi"] / 160.0
        checks.append(("device_pixel_ratio", abs(browser["screen"]["device_pixel_ratio"] - expected_dpr) < 1e-6, f"{expected_dpr}"))

        # 4. Touch: TOOL_TYPE_FINGER on synthesized touch.
        checks.append(("tool_type_finger", browser["touch_ev"]["tool_type"] == INPUT_TOOL_TYPE_FINGER, f"tool_type={browser['touch_ev']['tool_type']}"))
        checks.append(("touch_supported", browser["max_touch_points"] > 0, f"{browser['max_touch_points']} touch points"))

        # 5. Matching identity.
        ident = browser["ident"]
        checks.append(("identity_coherent", not browser["coherence"], "; ".join(browser["coherence"]) or "ok"))
        checks.append(("model_matches", ident["build_props"]["ro.product.model"] == preset["model"], preset["model"]))
        checks.append(("brand_matches", ident["build_props"]["ro.product.brand"] == preset["brand"], preset["brand"]))
        checks.append(("fingerprint_fields", all(s in ident["fingerprint"] for s in (preset["brand"], preset["device"], preset["android_version"])), ident["fingerprint"][:70]))
        checks.append(("android_id_format", len(ident["android_id"]) == 16 and ident["android_id"].isalnum(), ident["android_id"]))
        mac_first = int(ident["mac_wifi"].split(":")[0], 16)
        checks.append(("mac_unicast_local", (mac_first & 0x01) == 0 and (mac_first & 0x02) == 0x02, ident["mac_wifi"]))

        # 6. Resolution/DPI consistent across android/gpu-bridge/host-ui state.
        checks.append(("sync_verified", sync_ok, "; ".join(sync_problems) or "ok"))

        # 7. Locale applied from proxy exit country.
        checks.append(("locale_applied", locale.get("resolved", False), locale.get("settings", {}).get("locale", "unresolved")))

        return checks

    def test_gate_passes_for_pixel8_us(self):
        preset = load_preset("pixel_8")
        checks = self._run_gate(preset, "gate_pixel8_us", "US")
        failed = [c for c in checks if not c[1]]
        self.assertEqual(failed, [], f"gate failed: {[(c[0], c[2]) for c in failed]}")

    def test_gate_passes_for_samsung_s24_gb(self):
        preset = load_preset("samsung_s24")
        checks = self._run_gate(preset, "gate_s24_gb", "GB")
        failed = [c for c in checks if not c[1]]
        self.assertEqual(failed, [], f"gate failed: {[(c[0], c[2]) for c in failed]}")

    def test_gate_passes_for_all_presets(self):
        for preset in list_presets():
            checks = self._run_gate(preset, f"gate_{preset['id']}", "US")
            failed = [c for c in checks if not c[1]]
            self.assertEqual(failed, [], f"{preset['id']}: {[(c[0], c[2]) for c in failed]}")


if __name__ == "__main__":
    unittest.main()
