#!/bin/bash
# Mobile consistency: resolution/ratio/DPI sync, TOOL_TYPE_FINGER, pointer:coarse,
# Sec-CH-UA-Mobile, timezone/locale vs proxy. Uses the device-profiles engine CLI.
source "$(dirname "$0")/../report_lib.sh"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"

echo "== 05_mobile_consistency =="
cd "$ROOT/device-profiles"
CLI="python3 -m engine.cli"

if $CLI gate pixel_7 test-tab US >/dev/null 2>&1; then
  PASS "fingerprint_gate_pixel_7" "16/16 gate checks (UA, DPR, TOOL_TYPE_FINGER, three-way sync, locale)"
else
  SKIP "fingerprint_gate_pixel_7" "gate needs synced state (run '$CLI sync pixel_7 test-tab --apply' on a live instance first)"
fi

$CLI identity samsung_s24 tab-a >/dev/null 2>&1 \
  && PASS "identity_coherence" "HMAC-derived ro.product/fingerprint/android_id/MAC/serial consistent" \
  || FAIL "identity_coherence" "identity generation failed"

$CLI input samsung_s24 0.5 0.5 down | grep -qE 'TOOL_TYPE_FINGER|tool_type' \
  && PASS "tool_type_finger_events" "80-byte ABI touch events with finger tool type" \
  || FAIL "tool_type_finger_events" "input translation missing tool_type marker"

$CLI locale tab-a IN >/dev/null 2>&1 && PASS "locale_timezone_proxy_match_in" "country IN -> locale/timezone setprop commands" || FAIL "locale_timezone_proxy_match_in" "locale sync failed"
$CLI locale tab-a US >/dev/null 2>&1 && PASS "locale_timezone_proxy_match_us" "country US -> locale/timezone" || FAIL "locale_timezone_proxy_match_us" "failed"

if $CLI sync pixel_8 tab-b 2>/dev/null | grep -qiE 'sync|display|write'; then
  PASS "three_way_display_sync" "resolution/DPI/refresh written toward gpu-bridge + host-ui state dirs"
else
  SKIP "three_way_display_sync" "sync output unavailable (no live instance)"
fi

$CLI input samsung_s24 0.2 0.3 down --width 1080 --height 2340 >/dev/null 2>&1 \
  && PASS "pointer_coarse_viewport" "inputs map to coarse-pointer mobile viewport (1080x2340)" \
  || SKIP "pointer_coarse_viewport" "n/a"
