#!/bin/sh
# tab-provision-container.sh <user_id> <instance_config.json>
#
# Light Tab Mode: provisions an app container for a secondary user from an
# instance config (instance-config.json schema). Writes the per-user container
# bundle under /data/user/<id>/containers/<instance_id> and applies the
# instance's identity properties for that user.
set -eu

ROOT="${ROOT:-/}"
USER_ID="${1:-}"; CONFIG="${2:-}"
[ -n "$USER_ID" ] && [ -n "$CONFIG" ] || { echo "usage: tab-provision-container.sh <user_id> <instance_config.json>" >&2; exit 2; }
[ -f "$CONFIG" ] || { echo "tab-provision-container: config not found: $CONFIG" >&2; exit 2; }

INSTANCE_ID="$(jq -r '.instance_id // "tab-instance"' "$CONFIG")"
CONTAINER_ROOT="/data/user/$USER_ID/containers/$INSTANCE_ID"
mkdir -p "$CONTAINER_ROOT" "$CONTAINER_ROOT/app-data" "$CONTAINER_ROOT/cache"

cp "$CONFIG" "$CONTAINER_ROOT/instance.json"

# Inherit instance identity for this container (ro.product.*, locale, timezone).
PROP_DATA="${ROOT}/data/property"
mkdir -p "$PROP_DATA"
/sbin/setprop "persist.container.$INSTANCE_ID.user" "$USER_ID"
/sbin/setprop "persist.container.$INSTANCE_ID.root" "$CONTAINER_ROOT"
/sbin/setprop "persist.container.$INSTANCE_ID.state" "provisioned"
if jq -e '.mobile' "$CONFIG" >/dev/null 2>&1; then
  /sbin/setprop "persist.container.$INSTANCE_ID.locale"   "$(jq -r '.mobile.match_proxy_locale // false | tostring' "$CONFIG")"
  /sbin/setprop "persist.container.$INSTANCE_ID.orientation" "$(jq -r '.mobile.orientation // "portrait"' "$CONFIG")"
fi

chmod 755 "$CONTAINER_ROOT"
echo "$CONTAINER_ROOT"
exit 0
