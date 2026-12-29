#!/bin/sh
# /etc/init/android-player/boot.sh — early Android-player boot stage.
# - mounts binderfs and creates binder device nodes
# - creates legacy /dev/ashmem node (memfd_create is the kernel-side replacement)
# - runs the boot-time property injector
set -eu

PATH=/usr/sbin:/usr/bin:/sbin:/bin

mkdir -p /dev/binderfs /dev/socket /data/property /android-config

# binderfs: /dev/binder, /dev/hwbinder, /dev/vndbinder are provided by binderfs.
if mountpoint -q /dev/binderfs 2>/dev/null; then
  : # already mounted
elif mount -t binderfs binderfs /dev/binderfs 2>/dev/null; then
  :
else
  echo "[boot.sh] binderfs mount skipped (kernel without binderfs?)" >&2
fi

# Expose binder device nodes into /dev for userspace that expects them.
ln -sfn /dev/binderfs/binder     /dev/binder     2>/dev/null || true
ln -sfn /dev/binderfs/hwbinder   /dev/hwbinder   2>/dev/null || true
ln -sfn /dev/binderfs/vndbinder  /dev/vndbinder  2>/dev/null || true
chmod 666 /dev/binder /dev/hwbinder /dev/vndbinder 2>/dev/null || true

# Legacy ashmem compatibility node. Modern Android uses memfd_create; keep the
# node present so old libs that stat(/dev/ashmem) do not fail.
if [ ! -e /dev/ashmem ]; then mknod /dev/ashmem c 10 55 2>/dev/null || true; fi
chmod 666 /dev/ashmem 2>/dev/null || true

# Boot-time per-instance identity injection (ro.product.*, ro.build.fingerprint,
# persist.android_id, persist.sys.timezone, persist.sys.locale, sys.boot_completed).
if [ -x /sbin/android-prop-injector ]; then
  /sbin/android-prop-injector
fi

exit 0
