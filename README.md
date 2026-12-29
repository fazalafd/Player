# Player: Lightweight Tabbed Android Player

A Tauri v2-based Android desktop player that runs Android apps in droplets (tabs) on a desktop, with GPU-bridge, ARM translation, and per-app proxy profiles.

## Features

- **Android on Desktop**: Run Android games/apps in droplets synced to profiles (Pixel 7/8, S24)
- **GPU Bridge**: Hardware-accelerated frame sharing via shared memory, libgpu_bridge.so
- **ARM Translation**: Transparent ARM→X86_64 emulation with per-app proxy profiles
- **Droplet-Based UI**: Host UI (Tauri) shows per-tab controls, queues, and status
- **Multi-Engine**: Contracts, daemon, sync engine, locale sync, device identity
- **Packaging**: Linux aarch64 DEB/TAR + Android base squashfs + QA benchmarks

## Tech Stack

- **Host**: Tauri v2 (Rust + Web UI)
- **Core Daemon**: Rust (gRPC + shared memory + profiling)
- **GPU Bridge**: C with shared memory fences
- **Contracts**: Protocol Buffers, Rust & TS bindings
- **Proxy Net**: Python tun2socks-based packet injector
- **Device Profiles**: Python engine for locale/fingerprint/id sync
- **QA Bench**: 6 checks (sizes, RAM, FPS, proxy leak, mobile consistency)

## Install (Linux aarch64)

```bash
# DEB
sudo dpkg -i android-player_0.1.0_aarch64.deb

# Or from TAR
tar -xzf android-player_0.1.0_aarch64.tar.gz
cd android-player
./bin/android-player-server --config instance.json
```

## Quick Start

1. Install the DEB package
2. Launch `$HOME/.local/share/android-player/bin/android-player-server --config ~/.config/android-player/instance.json`
3. Open a profile (Pixel 8, Pixel 7, S24) to start an Android droplet

## AI Integration

Run inside a Tauri window (host-ui uses same daemon gRPC endpoint). GPU bridge shares frames to remote agents/obscura via shm.

## Development

- `cd /home/ubuntu/android-player`
- `./packager/build-linux.sh` builds DEB/TAR + squashed rootfs
- `./tests-bench/run_bench.sh` runs full QA suite
- `mkdir -p device-profiles/state && dev/provision-single-fingerprint-profile.py` tests a device preset

## License

\$12,000; per-line attribution: (list authors/credits)
