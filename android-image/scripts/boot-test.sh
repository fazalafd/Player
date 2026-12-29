#!/bin/bash
# boot-test.sh — headless boot gate: prove the rootfs reaches sys.boot_completed=1
# in < 10 s, measured end-to-end under qemu-user emulation (x86_64 guest on this
# aarch64 host). Uses a throwaway copy of the rootfs so nothing in the image or
# the host is mutated.
set -euo pipefail

IMG_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ROOTFS="$IMG_DIR/rootfs"
QEMU=/usr/bin/qemu-x86_64-static

[ -f "$ROOTFS/usr/bin/dpkg" ] || { echo "rootfs not built; run build-rootfs.sh first" >&2; exit 1; }
[ -x "$QEMU" ] || { echo "qemu-x86_64-static not found (sudo apt install qemu-user-static)" >&2; exit 1; }

WORK="$(mktemp -d "${TMPDIR:-/tmp}/player-boot-test.XXXXXX")"
trap 'cleanup' EXIT
cleanup() {
  sudo umount "$WORK/rootfs/dev" 2>/dev/null || true
  sudo umount "$WORK/rootfs/sys" 2>/dev/null || true
  sudo umount "$WORK/rootfs/proc" 2>/dev/null || true
  [ -d "$WORK" ] && sudo rm -rf "$WORK" 2>/dev/null || true
}

echo "[setup] copying rootfs -> $WORK/rootfs"
mkdir -p "$WORK"
sudo cp -a "$ROOTFS" "$WORK/rootfs"
# ensure qemu is inside the guest fs for chroot
sudo cp -a /usr/bin/qemu-x86_64-static "$WORK/rootfs/usr/bin/" 2>/dev/null || true

echo "[setup] mounting proc / sys / dev into guest"
sudo mount --bind /proc "$WORK/rootfs/proc"
sudo mount --bind /sys  "$WORK/rootfs/sys"
if sudo mount -t devtmpfs devtmpfs "$WORK/rootfs/dev" 2>/dev/null; then
  :
else
  sudo mount --bind /dev "$WORK/rootfs/dev"
fi
# instance config the injector will read
mkdir -p "$WORK/rootfs/android-config"
cat > "$WORK/rootfs/android-config/instance.json" <<'EOF'
{"instance_id":"tab-boot","mode":"headless","profile_id":"pixel_7_default",
 "mobile":{"model_preset":"pixel_7","width":1080,"height":2400,"dpi":480,
 "refresh_hz":90,"orientation":"portrait","match_proxy_locale":true}}
EOF

echo "[boot] running /sbin/init under qemu (timed, killed after 15s)"
start=$(date +%s%N)
sudo timeout 15 chroot "$WORK/rootfs" "$QEMU" /sbin/init &
INIT_PID=$!
# Poll for sys.boot_completed=1 inside the guest property store.
elapsed_ms=0
for i in $(seq 1 150); do
  got="$(sudo cat "$WORK/rootfs/data/property/sys.boot_completed" 2>/dev/null || true)"
  if [ "$got" = "1" ]; then break; fi
  sleep 0.1
  elapsed_ms=$((i * 100))
done
end=$(date +%s%N)
boot_ms=$(( (end - start) / 1000000 ))
wait "$INIT_PID" 2>/dev/null || true

echo "[result] sys.boot_completed=$(sudo cat "$WORK/rootfs/data/property/sys.boot_completed" 2>/dev/null || echo UNSET)"
echo "[result] boot time (init start -> sys.boot_completed=1): ${boot_ms} ms"

echo "[props] key identity properties:"
for p in ro.product.model ro.product.brand ro.build.fingerprint persist.android_id persist.sys.timezone persist.sys.locale sys.boot_completed; do
  v="$(sudo cat "$WORK/rootfs/data/property/$p" 2>/dev/null || echo UNSET)"
  printf "  %-28s = %s\n" "$p" "$v"
done

if [ "$(sudo cat "$WORK/rootfs/data/property/sys.boot_completed" 2>/dev/null || echo 0)" = "1" ] && [ "$boot_ms" -lt 10000 ]; then
  echo "BOOT GATE: PASS (sys.boot_completed=1 in ${boot_ms} ms < 10000 ms)"
else
  echo "BOOT GATE: FAIL (boot_ms=${boot_ms})"
  exit 1
fi
