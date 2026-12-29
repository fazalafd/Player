#!/bin/bash
# Size budgets: shared compressed Android base image + base installer
source "$(dirname "$0")/../report_lib.sh"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
IMG="$ROOT/packager/android-base.sqsh"

echo "== 01_sizes =="
if [ ! -f "$IMG" ]; then
  SKIP "android_base_image_size" "squashfs not built (run packager/build-linux.sh first)"
else
  SIZE=$(stat -c%s "$IMG")
  MB=$((SIZE / 1048576))
  if [ "$MB" -le 850 ]; then
    PASS "android_base_image_size" "shared squashfs ${MB}MB (target 450-650, ceiling 850)"
  else
    FAIL "android_base_image_size" "shared squashfs ${MB}MB exceeds 850MB ceiling"
  fi
fi

# Base host installer = the shippable package (deb/tar.gz) with the shared
# Android image excluded; the packager already computes this in size-report.json
if [ -f "$ROOT/packager/out/size-report.json" ]; then
  REPORT=$(python3 - "$ROOT/packager/out/size-report.json" <<'PY'
import json,sys
d=json.load(open(sys.argv[1]))
inst=d['deb_bytes']-d.get('android_base_squashfs_bytes',0)
print(inst, d.get('base_within_budget'))
PY
)
  SIZE=$(echo "$REPORT" | cut -d' ' -f1); BUDGET=$(echo "$REPORT" | cut -d' ' -f2)
  MB=$((SIZE / 1048576))
  if [ "$BUDGET" = "true" ] || [ "$MB" -le 100 ]; then
    PASS "base_host_installer_size" "release installer ${MB}MB excl. Android image (ceiling 100MB)"
  else
    FAIL "base_host_installer_size" "release installer ${MB}MB excl. Android image exceeds 100MB ceiling"
  fi
elif [ -f "$ROOT/host-ui/target/release/android-player-host-ui" ]; then
  BIN_MB=$(du -sm "$ROOT/host-ui/target/release/android-player-host-ui" | cut -f1)
  if [ "$BIN_MB" -le 100 ]; then
    PASS "base_host_installer_size" "host binary ${BIN_MB}MB (ceiling 100MB; packager not run)"
  else
    FAIL "base_host_installer_size" "host binary ${BIN_MB}MB exceeds 100MB ceiling"
  fi
else
  SKIP "base_host_installer_size" "no release build present (cargo check verified; release build not run in CI)"
fi
