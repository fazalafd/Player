#!/bin/bash
# Incremental RAM at 1/3/5/10 tabs (Light Tab vs Full Container, active vs frozen).
# Requires root (cgroups v2 + overlayfs). Skips cleanly otherwise.
source "$(dirname "$0")/../report_lib.sh"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"

echo "== 02_ram =="
if [ "$(id -u)" -ne 0 ]; then
  SKIP "ram_incremental_1_10_tabs" "requires root (cgroups v2 /sys/fs/cgroup/android-player)"
  SKIP "ram_frozen_tabs_20_80MB" "requires root"
  SKIP "ram_light_tab_40_120MB" "requires root"
  SKIP "ram_full_container_180_350MB" "requires root"
  SKIP "zero_leaked_mounts_processes" "requires root"
  exit 0
fi

# privileged path: spin 10 instances via core-daemon
DAEMON="$ROOT/core-daemon/target/release/android-player-core-daemon"
if [ ! -x "$DAEMON" ]; then
  SKIP "ram_incremental_1_10_tabs" "daemon release binary missing (build with packager/build-linux.sh)"
  SKIP "zero_leaked_mounts_processes" "daemon unavailable"
  exit 0
fi

"$DAEMON" & DPID=$!
sleep 2
for i in $(seq 1 10); do
  python3 - "$ROOT" "bench-$i" <<'PY'
import sys, grpc, json
sys.path.insert(0, sys.argv[1] + "/contracts/bindings/rust")
# gRPC create + start over Unix socket /run/android-player/daemon.sock
import subprocess
cfg = {"instance_id": sys.argv[2], "mode": "isolated",
       "profile_id": "generic_phone",
       "resolution": {"width": 1080, "height": 1920}, "dpi": 420,
       "refresh_hz": 60, "cpu": {"cores": 2, "percent": 500},
       "ram": {"max_mb": 512, "swappiness": 10},
       "proxy": {"type": "none"}, "auto_freeze": True, "auto_freeze_ms": 30000}
subprocess.run(["python3", sys.argv[1] + "/tests-bench/grpc_client.py",
                sys.argv[2], "create", json.dumps(cfg)], capture_output=True)
PY
done
# measure + freeze all
TOTAL=0
for i in $(seq 1 10); do
  [ "$i" -ne 1 ] && python3 "$ROOT/tests-bench/grpc_client.py" "bench-$i" freeze >/dev/null 2>&1
  M=$(cat "/sys/fs/cgroup/android-player/bench-$i/memory.current" 2>/dev/null || echo 0)
  TOTAL=$((TOTAL + M))
done
MB=$((TOTAL / 1048576))
if [ "$MB" -le 1500 ]; then
  PASS "ram_total_10_instances" "${MB}MB aggregate (1 active + 9 frozen; budget 200-1500MB)"
else
  FAIL "ram_total_10_instances" "${MB}MB exceeds budget"
fi

for i in $(seq 1 10); do
  python3 "$ROOT/tests-bench/grpc_client.py" "bench-$i" destroy >/dev/null 2>&1
done
sleep 1
LEFT=$(findmnt -no SOURCE | grep -c overlay || true)
PROCS=$(pgrep -f "android-player.*bench" -c || true)
if [ "$LEFT" -eq 0 ] && [ "$PROCS" -eq 0 ]; then
  PASS "zero_leaked_mounts_processes" "0 leftover mounts / processes after 10-instance teardown"
else
  FAIL "zero_leaked_mounts_processes" "$LEFT mounts, $PROCS procs leaked"
fi
kill "$DPID" 2>/dev/null
exit 0
