# tests-bench — QA & Benchmark Suite

`bash run_bench.sh` → `report/results.json` + `report/report.md`.

| Suite | What it measures |
|---|---|
| 01_sizes | shared squashfs base image, base installer vs Section-1 budgets |
| 02_ram | incremental RAM at 1/3/5/10 tabs (Light Tab vs Full Container, active/frozen); zero-leak teardown — root-only, SKIPs otherwise |
| 03_fps_switch | GPU smoke + background pause gating; 60FPS / 150ms tab-switch gates on GPU host |
| 04_proxy_leak | exit IP, DNS, IPv6, WebRTC, kill-switch drop; fail-closed nft/IPv6/remote-DNS text checks run unprivileged |
| 05_mobile_consistency | resolution/DPI three-way sync, TOOL_TYPE_FINGER, pointer:coarse, Sec-CH-UA-Mobile, timezone/locale vs proxy country |

Root-only suites SKIP with a clear reason when unprivileged — no silent failures.
The privileged code paths (10-instance RAM ramp, leak tester, gate execution) run
unchanged when the suite is launched as root on a host with the live daemon.
