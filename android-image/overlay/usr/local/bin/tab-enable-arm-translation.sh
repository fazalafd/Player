#!/bin/sh
# tab-enable-arm-translation.sh — enable optional ARM translation hooks.
#
# Marks the rootfs as Houdini/libndk translation-capable so the boot-time
# property injector sets ro.product.cpu.abilist to include armeabi-v7a and
# arm64-v8a. On a real device this is where the libndk native bridge and
# Houdini libraries would be bind-mounted into /compatibility/ndk. Here we
# create the hook directory structure and a marker file; no x86_64 host
# binaries are required.
set -eu
ROOT="${ROOT:-/}"
NDK_ROOT="${ROOT}/compatibility/ndk"
HOUDINI_DIR="${ROOT}/compatibility/houdini"

mkdir -p "$NDK_ROOT/arm" "$NDK_ROOT/arm64" "$HOUDINI_DIR"
touch "${ROOT}/compatibility/enable_arm_translation"

# Stub .note.gnu.build-id-free placeholder docs (real Houdini libs come from
# the OEM ARM-translation package and are not part of this stripped image).
cat > "$NDK_ROOT/README" <<'EOF'
Optional ARM translation hooks (libndk / Houdini).
Populate:
  $NDK_ROOT/arm/*      — armeabi-v7a native bridge libs
  $NDK_ROOT/arm64/*    — arm64-v8a native bridge libs
  $HOUDINI_DIR/*       — Houdini runtime (yolo libs)
Then ensure LD_LIBRARY_PATH / dlopen fallbacks in the player daemon point here.
EOF

/sbin/setprop ro.product.cpu.abilist "armeabi-v7a,arm64-v8a,x86_64" 2>/dev/null || true
echo "ARM translation hooks enabled at /compatibility/{ndk,houdini}"
exit 0
