import json
import os
import sys
import unittest

sys.path.insert(0, os.path.normpath(os.path.join(os.path.dirname(__file__), "..")))

from engine.locale_sync import (
    COUNTRY_LOCALE,
    LOCALE_DIR,
    apply_locale,
    on_proxy_exit_ip,
    resolve_locale,
)


class TestLocaleSync(unittest.TestCase):
    def test_resolve_known_countries(self):
        us = resolve_locale("US")
        self.assertEqual(us["locale"], "en-US")
        self.assertEqual(us["timezone"], "America/New_York")
        self.assertEqual(resolve_locale("jp")["locale"], "ja-JP")

    def test_resolve_unknown_returns_none(self):
        self.assertIsNone(resolve_locale("XX"))

    def test_setprop_commands(self):
        result = apply_locale("inst_locale", "GB", dry_run=True)
        self.assertTrue(result["resolved"])
        self.assertIn("setprop persist.sys.language en", result["setprop"])
        self.assertIn("setprop persist.sys.timezone Europe/London", result["setprop"])
        self.assertIn("setprop ro.product.locale en-GB", result["setprop"])

    def test_apply_writes_state(self):
        result = apply_locale("inst_locale", "DE", dry_run=False)
        self.assertTrue(result["applied"])
        path = os.path.join(LOCALE_DIR, "inst_locale.json")
        self.assertTrue(os.path.exists(path))
        with open(path) as fh:
            state = json.load(fh)
        self.assertEqual(state["country"], "DE")
        self.assertEqual(state["settings"]["timezone"], "Europe/Berlin")

    def test_proxy_exit_ip_hook(self):
        result = on_proxy_exit_ip("inst_locale", "203.0.113.7", "JP", dry_run=False)
        self.assertTrue(result["resolved"])
        self.assertEqual(result["exit_ip"], "203.0.113.7")
        self.assertEqual(result["settings"]["locale"], "ja-JP")

    def test_proxy_hook_without_country_is_noop(self):
        result = on_proxy_exit_ip("inst_locale", "203.0.113.7", None, dry_run=True)
        self.assertFalse(result["resolved"])


if __name__ == "__main__":
    unittest.main()
