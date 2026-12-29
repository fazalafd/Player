#!/bin/bash
# build-rootfs.sh — build the stripped AOSP x86_64 player rootfs image.
#
# Stage 1: debootstrap --foreign --arch=amd64 minbase (package files extracted,
#          no chroot required on this aarch64 host).
# Stage 2: overlay Android-player files (init, property injector, tab-mode
#          helpers, binderfs/ashmem compat, fstab).
# Stage 3: strip docs/man/locales/apt cache.
# Stage 4: pack as squashfs (xz + x86 bcj filter) — target <= 650 MB compressed.
#
# Output: output/android-player-rootfs-x86_64.squashfs
set -euo pipefail

IMAGE_NAME="android-player-rootfs-x86_64.squashfs"
IMG_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ROOTFS="$IMG_DIR/rootfs"
OVERLAY="$IMG_DIR/overlay"
OUTPUT="$IMG_DIR/output"
IMAGE="$OUTPUT/$IMAGE_NAME"
SUITE="${SUITE:-noble}"
MIRROR="${MIRROR:-http://archive.ubuntu.com/ubuntu}"
ARCH=amd64

mkdir -p "$ROOTFS" "$OUTPUT"

echo "[1/4] debootstrap --foreign --arch=$ARCH $SUITE -> $ROOTFS"
if [ ! -f "$ROOTFS/usr/bin/dpkg" ]; then
  debootstrap --foreign --arch="$ARCH" --variant=minbase \
    --include=iproute2,kmod,net-tools,ca-certificates \
    "$SUITE" "$ROOTFS" "$MIRROR"
else
  echo "    rootfs already present; skipping debootstrap"
fi

echo "[2/4] applying Android-player overlay"
( cd "$OVERLAY" && tar cf - . ) | ( cd "$ROOTFS" && tar xpf - )
chmod 755 "$ROOTFS/sbin/init" "$ROOTFS/sbin/android-prop-injector" \
          "$ROOTFS/sbin/getprop" "$ROOTFS/sbin/setprop" "$ROOTFS/sbin/android-fstab" \
          "$ROOTFS/etc/init/android-player/boot.sh" \
          "$ROOTFS/usr/local/bin/"*.sh 2>/dev/null || true

# Device nodes: legacy ashmem compatibility node (binderfs devices created at
# runtime by boot.sh when binderfs is available).
if [ ! -e "$ROOTFS/dev/ashmem" ]; then
  mknod "$ROOTFS/dev/ashmem" c 10 55 2>/dev/null || true
fi
chmod 666 "$ROOTFS/dev/ashmem" 2>/dev/null || true

# Android-userland directory skeleton.
for d in system/vendor data/cache compatibility android-config; do
  mkdir -p "$ROOTFS/$d"
done

echo "[3/4] stripping bloat (docs, man, locales, i18n, apt cache)"
rm -rf "$ROOTFS/usr/share/doc" "$ROOTFS/usr/share/man" \
       "$ROOTFS/usr/share/locale" "$ROOTFS/usr/share/locale-langpack" \
       "$ROOTFS/usr/share/i18n" "$ROOTFS/usr/share/zoneinfo" \
       "$ROOTFS/var/cache/apt" "$ROOTFS/var/lib/apt/lists" 2>/dev/null || true
# Keep only C and UTF-8 locales if locale data survives.
find "$ROOTFS/usr/lib/locale" -type d -mindepth 1 -maxdepth 1 ! -name 'C*' ! -name 'POSIX*' -not -path '*utf-8*' -not -path '*UTF-8*' 2>/dev/null \
  | xargs -r rm -rf 2>/dev/null || true
rm -rf "$ROOTFS/root/.cache" 2>/dev/null || true

echo "[4/4] packing squashfs (xz, x86 bcj filter)"
rm -f "$IMAGE"
mksquashfs "$ROOTFS" "$IMAGE" -comp xz -b 1M -Xbcj x86 -noappend -root-owned -progress

SIZE_BYTES=$(stat -c %s "$IMAGE")
SIZE_MB=$(( SIZE_BYTES / 1048576 ))
echo "------------------------------------------------------------"
echo "IMAGE: $IMAGE"
echo "SIZE:  $SIZE_BYTES bytes (~${SIZE_MB} MB)  (gate: <= 650 MB)"
if [ "$SIZE_BYTES" -le $((650 * 1048576)) ]; then echo "SIZE GATE: PASS"; else echo "SIZE GATE: FAIL"; fi
echo "------------------------------------------------------------"
