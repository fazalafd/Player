#!/bin/bash
# verify-image.sh — validate the built player rootfs image.
set -euo pipefail

IMG_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
IMAGE="$IMG_DIR/output/android-player-rootfs-x86_64.squashfs"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

echo "== verify-image.sh =="
[ -f "$IMAGE" ] || { echo "image not found: $IMAGE (run build-rootfs.sh first)" >&2; exit 1; }

SIZE=$(stat -c %s "$IMAGE")
echo "[size] $SIZE bytes ($((SIZE/1048576)) MB)"
[ "$SIZE" -le $((650*1048576)) ] && echo "size gate: PASS" || { echo "size gate: FAIL" >&2; exit 1; }

echo "[contents] listing key files..."
unsquashfs -q -d "$WORK/rootfs" "$IMAGE" >/dev/null 2>&1

check() { [ -e "$WORK/rootfs/$1" ] && echo "  OK  $1" || { echo "  MISSING $1" >&2; MISSING=1; }; }

check sbin/init
check sbin/android-prop-injector
check sbin/getprop
check sbin/setprop
check sbin/android-fstab
check etc/init/android-player/boot.sh
check etc/fstab
check usr/local/bin/tab-add-secondary-user.sh
check usr/local/bin/tab-provision-container.sh
check usr/local/bin/tab-switch-user.sh
check usr/local/bin/tab-enable-arm-translation.sh
check dev/ashmem

echo "[property injector test] running injector against extracted rootfs..."
mkdir -p "$WORK/android-config"
cat > "$WORK/android-config/instance.json" <<'EOF'
{"instance_id":"tab-01","mode":"headless","profile_id":"pixel_7_default",
 "mobile":{"model_preset":"pixel_7","width":1080,"height":2400,"dpi":480,
 "refresh_hz":90,"orientation":"portrait","match_proxy_locale":true}}
EOF
ROOT="$WORK/rootfs" INSTANCE_CONFIG="$WORK/android-config/instance.json" \
  sh "$WORK/rootfs/sbin/android-prop-injector"

check_prop() {
  local name="$1" want_partial="${2:-}"
  local got
  got="$(ROOT="$WORK/rootfs" sh "$WORK/rootfs/sbin/getprop" "$name" || true)"
  if [ -n "$got" ]; then echo "  OK  $name=$got"
  else echo "  MISSING prop $name" >&2; MISSING=1; fi
}

check_prop ro.product.model
check_prop ro.build.fingerprint
check_prop persist.android_id
check_prop persist.sys.timezone
check_prop persist.sys.locale
check_prop sys.boot_completed 1

echo "[ro.* immutability] attempting to overwrite ro.product.model (should fail)..."
ROOT="$WORK/rootfs" sh "$WORK/rootfs/sbin/setprop" ro.product.model "Tampered" && \
  { echo "  FAIL ro.* not immutable" >&2; MISSING=1; } || echo "  OK ro.* immutable"

echo "[tab-mode helpers] syntax check"
for s in tab-add-secondary-user tab-provision-container tab-switch-user tab-enable-arm-translation; do
  sh -n "$WORK/rootfs/usr/local/bin/$s.sh" && echo "  OK  $s.sh syntax"
done

echo "[ABI headers] compile contracts/tests/abi_check.c"
if command -v gcc >/dev/null 2>&1; then
  gcc -std=c11 -I "$IMG_DIR/../contracts/abi" -Wall -Wextra -Werror \
    -DANDROID_PLAYER_SHM_STATIC_ASSERT -DANDROID_PLAYER_INPUT_STATIC_ASSERT \
    "$IMG_DIR/../contracts/tests/abi_check.c" -o "$WORK/abi_check" && echo "  OK abi_check.c compiles"
else
  echo "  SKIP gcc not found"
fi

if [ "${MISSING:-}" = "1" ]; then echo "VERIFY: FAIL"; exit 1; fi
echo "VERIFY: PASS"
