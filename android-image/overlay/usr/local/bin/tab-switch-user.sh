#!/bin/sh
# tab-switch-user.sh <user_id>
#
# Light Tab Mode: switches the active Android user context for the current
# tab/session by flipping persist.sys.current_user. Returns the previous user.
set -eu
ROOT="${ROOT:-/}"
USER_ID="${1:-}"
[ -n "$USER_ID" ] || { echo "usage: tab-switch-user.sh <user_id>" >&2; exit 2; }
PROP_DATA="${ROOT}/data/property"
PREV="$(/sbin/getprop persist.sys.current_user 2>/dev/null || echo "")"
/sbin/setprop persist.sys.current_user "$USER_ID"
/sbin/setprop "persist.sw.user.$USER_ID.state" "running"
if [ -n "$PREV" ] && [ "$PREV" != "$USER_ID" ]; then
  /sbin/setprop "persist.sw.user.$PREV.state" "idle"
fi
echo "$PREV"
exit 0
