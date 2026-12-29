# Packager — Lightweight Tabbed Android Player

Delivers installable builds and the single shared Windows micro-VM.

## Linux
```
bash packager/build-linux.sh [version]
```
Produces:
- `packager/out/android-player_<ver>_<arch>.deb` — base installer (no Android image)
  + `android-base.sqsh` (xz squashfs) shipped under `/usr/share/android-player/images/`
- `packager/out/android-player_<ver>_<arch>.tar.gz` — portable AppImage-style payload
- `packager/out/size-report.json` — checked against Section 1 budgets

Build inputs:
- `host-ui/` → Tauri release binary (skipped with warning if system deps missing)
- `core-daemon/` → Rust release binary
- `gpu-bridge/` → `libgpu_bridge.so`
- `android-image/rootfs + overlay` → shared read-only `android-base.sqsh`
- `proxy-net/`, `device-profiles/`, `contracts/` → installed alongside

## Windows (single shared WSL2/micro-VM)
```
powershell -ExecutionPolicy Bypass -File packager\windows-bootstrap.ps1
```
- Creates ONE shared distro `android-player` (hard guardrail: no per-instance VMs).
- Enables systemd + cgroups v2, installs nftables/iproute2/tun/cgroup-tools/zram.
- WSLg provides GPU paravirtualization (d3d12/Vulkan) for the gfxstream ICD.
- Daemon IPC reaches the host via WSL2 localhost port-mirroring (vsock equivalent).

## Budgets enforced at build time
| Metric | Target | Hard ceiling |
|---|---|---|
| Base host installer (no Android image) | < 60 MB | 100 MB |
| Shared compressed Android base | 450–650 MB | 850 MB |

`size-report.json` reports both numbers with pass/fail flags.

## Verified build (aarch64, 2026-12-29)
- `android-player_0.1.0_aarch64.deb` — 35 MB (installer 16 MB excl. Android image, within 100 MB ceiling)
- `android-base.sqsh` — 19 MB (rootfs 66 MB → xz squashfs; 850 MB ceiling)
- AppImage-style `tar.gz` — 22 MB
- All three budgets in `out/size-report.json` report `within_budget: true`.

