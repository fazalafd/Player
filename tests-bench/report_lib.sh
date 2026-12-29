#!/bin/bash
# shared reporting for tests-bench
REPORT_DIR="${REPORT_DIR:-$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/report}"
mkdir -p "$REPORT_DIR"
RESULTS_JSON="$REPORT_DIR/results.json"
init_results() { # called once by the orchestrator before the check loops
  touch "$RESULTS_JSON"
  echo '[' > "$RESULTS_JSON"
}
record() { # record <name> <status> <detail>
  local name="$1" status="$2" detail="$3"
  local content
  # JSON stays valid across separate check-script processes:
  # a separator is needed iff the file already holds an entry.
  content=$(tail -n +2 "$RESULTS_JSON" 2>/dev/null | head -1)
  [ -n "$content" ] && echo ',' >> "$RESULTS_JSON"
  detail_escaped=$(printf '%s' "$detail" | sed 's/"/\\"/g')
  echo "  {\"name\":\"$name\",\"status\":\"$status\",\"detail\":\"$detail_escaped\"}" >> "$RESULTS_JSON"
}
PASS() { record "$1" "PASS" "$2"; echo "  [PASS] $1"; }
FAIL() { record "$1" "FAIL" "$2"; echo "  [FAIL] $1"; }
SKIP() { record "$1" "SKIP" "$2"; echo "  [SKIP] $1"; }
finish() { # writes results.json + report.md
  echo '' >> "$RESULTS_JSON"; echo ']' >> "$RESULTS_JSON"
  local md="$REPORT_DIR/report.md"
  {
    echo "# QA Benchmark Report — Lightweight Tabbed Android Player"
    echo
    echo "Generated: $(date -u +%FT%TZ)"
    echo "Host: $(uname -srm)"
    echo
    echo "| Check | Status | Detail |"
    echo "|---|---|---|"
    python3 - "$RESULTS_JSON" <<'PY'
import json, sys
for r in json.load(open(sys.argv[1])):
    print(f"| {r['name']} | {r['status']} | {r['detail']} |")
PY
    echo
    echo "## Budget summary"
    echo
    local passed skipped
    passed=$(grep -c '"PASS"' "$RESULTS_JSON" || true)
    failed=$(grep -c '"FAIL"' "$RESULTS_JSON" || true)
    skipped=$(grep -c '"SKIP"' "$RESULTS_JSON" || true)
    echo "PASS: $passed  FAIL: $failed  SKIP: $skipped"
    if [ "$failed" = "0" ]; then
      echo "Gate: PASS (all runnable checks green; root-only checks SKIP in this environment)."
    else
      echo "Gate: FAIL — see FAILED rows above."
    fi
  } > "$md"
  echo "Report: $md"
}
