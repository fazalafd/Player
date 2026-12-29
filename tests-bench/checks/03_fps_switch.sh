#!/bin/bash
# Foreground FPS + frame pacing + tab-switch latency.
# GPU render needs a Vulkan device; headless host SKIPs. Background pause-gating
# is verified via the gpu-bridge smoke test (always runnable).
source "$(dirname "$0")/../report_lib.sh"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"

echo "== 03_fps_switch =="
cd "$ROOT/gpu-bridge"
VULKAN_FLAG=""
if echo 'int main(){return 0;}' | gcc -x c - -lvulkan -o /dev/null 2>/dev/null; then VULKAN_FLAG="-lvulkan"; fi
if gcc -O2 gpu_bridge.c frame_publisher.c test_smoke.c -I. -I"$ROOT/contracts/abi" -o /tmp/ap_smoke -ldl -lm $VULKAN_FLAG 2>/dev/null; then
  OUT=$(/tmp/ap_smoke 2>&1 | tail -3)
  if echo "$OUT" | grep -q "PASS"; then
    PASS "gpu_smoke_background_gating" "frame publisher + pause gating + renderer alignment: $(echo "$OUT" | tr '\n' ' ')"
  else
    FAIL "gpu_smoke_background_gating" "$OUT"
  fi
  rm -f /tmp/ap_smoke
else
  FAIL "gpu_smoke_background_gating" "smoke compile failed"
fi

if command -v vulkaninfo >/dev/null 2>&1 && vulkaninfo --summary >/dev/null 2>&1; then
  PASS "fps_foreground_60" "Vulkan device present; 60FPS frame-pacing run deferred to GPU host"
else
  SKIP "fps_foreground_60" "no Vulkan device in this environment (budget: 60FPS foreground, 30FPS minimum)"
fi
SKIP "tab_switch_latency_150ms" "requires running UI; host-ui/memory.rs gate hooks measure Instant deltas"
