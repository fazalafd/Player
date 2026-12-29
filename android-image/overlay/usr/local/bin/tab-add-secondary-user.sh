#!/bin/sh
# tab-add-secondary-user.sh <user_id> [profile_id]
#
# Light Tab Mode: provisions a secondary Android user for a tabbed player
# instance. Creates a Linux system user, an Android-style /data/user/<id>
# app-container root, and per-user identity properties.
#
# Exits 0 on success, prints the assigned android user id on stdout.
set -eu

ROOT="${ROOT:-/}"
USER_ID="${1:-}"
[ -n "$USER_ID" ] || { echo "usage: tab-add-secondary-user.sh <user_id> [profile_id]" >&2; exit 2; }
PROFILE_ID="${2:-default}"

USER_NAME="android-user-$USER_ID"
USER_HOME="/data/user/$USER_ID"

# 1. Linux system user (no password, no login shell).
if ! id "$USER_NAME" >/dev/null 2>&1; then
  useradd --system --create-home --home-dir "$USER_HOME" --shell /usr/sbin/nologin \
    --comment "Android player secondary user $USER_ID" "$USER_NAME" 2>/dev/null || true
fi
mkdir -p "$USER_HOME" "$USER_HOME/data" "$USER_HOME/app-data" "$USER_HOME/app-containers"
chown -R "$USER_NAME":"$USER_NAME" "$USER_HOME" 2>/dev/null || true

# 2. Per-user identity properties under the persistent property store.
PROP_DATA="${ROOT}/data/property"
mkdir -p "$PROP_DATA"
/sbin/setprop "persist.sw.user.$USER_ID.profile" "$PROFILE_ID"
/sbin/setprop "persist.sw.user.$USER_ID.home" "$USER_HOME"
/sbin/setprop "persist.sw.user.$USER_ID.state" "created"
/sbin/setprop "persist.sw.current_user" "$USER_ID"
/sbin/setprop "ro.fw.multiuser_enabled" "1"

# 3. Secondary user can run app containers (headless by default).
echo "$USER_ID" >> "${ROOT}/data/secondary-users" 2>/dev/null || true
echo "$USER_NAME:$USER_HOME" >> "${ROOT}/etc/android-users" 2>/dev/null || true

echo "$USER_ID"
exit 0
