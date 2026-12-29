#!/bin/bash
# QA benchmark orchestrator — runs all checks, emits JSON + Markdown report.
set -u
cd "$(dirname "$0")"
source "$(pwd)/report_lib.sh"
export REPORT_DIR="$(pwd)/report"
init_results
for c in checks/0*.sh checks/1*.sh checks/2*.sh; do
  [ -e "$c" ] || continue
  bash "$c"
done
finish
FAILOPT=$(grep -c '"FAIL"' "$REPORT_DIR/results.json" || true)
if [ "$FAILOPT" -gt 0 ]; then
  echo "SOME CHECKS FAILED — see $REPORT_DIR/report.md"
  exit 1
fi
echo "All runnable checks green (root-only suites SKIPped cleanly)."
