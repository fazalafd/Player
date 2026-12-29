# Agent 8: Mobile Device Profile & Consistency Engine

Phase 1 implementation for the Android player system. Provides verified device presets, identity consistency, resolution/DPI synchronization, input translation, and locale sync.

## Directory Structure

```
device-profiles/
├── schema/device-preset.schema.json        # JSON Schema for presets
├── profiles/
│   ├── pixel_8.json                        # Google Pixel 8 (1080x2400, 480dpi, 120Hz)
│   ├── samsung_s24.json                    # Samsung Galaxy S24 (1080x2340, 480dpi, 120Hz)
│   ├── pixel_7.json                        # Google Pixel 7 (1080x2400, 480dpi, 90Hz)
│   └── generic_phone.json                  # Generic fallback (1080x2160, 420dpi, 60Hz)
├── engine/
│   ├── presets.py                          # Load/validate presets against contract ranges
│   ├── identity.py                         # Coherent device identity (MAC, serial, fingerprint, android_id)
│   ├── sync.py                             # Resolution/DPI sync across android/gpu-bridge/host-ui
│   ├── input_translator.py                 # Mouse → MotionEvent (TOOL_TYPE_FINGER)
│   ├── locale_sync.py                      # Locale/timezone from proxy exit IP
│   └── cli.py                              # Command-line interface
├── tests/
│   ├── test_presets.py
│   ├── test_identity.py
│   ├── test_sync.py
│   ├── test_input.py
│   ├── test_locale.py
│   └── test_fingerprint_gate.py
├── run_tests.sh                            # Run all unit tests
└── __init__.py
```

## Contracts

The engine conforms to Phase 0 contracts in `/contracts`:
- `contracts/schemas/instance-config.json` — Instance configuration schema
- `contracts/tests/instance-config.example.json` — Phase 0 reference config
- `contracts/abi/input-event.h` — Input event ABI (80-byte packed record)

## Usage

```bash
# List verified presets
python3 -m device-profiles.engine.cli list-profiles

# Generate coherent identity for preset + instance
python3 -m device-profiles.engine.cli identity pixel_8 inst_001

# Sync resolution/DPI (dry run by default)
python3 -m device-profiles.engine.cli sync pixel_8 inst_001

# Sync with actual state writes (requires adb for android_wm commands)
python3 -m device-profiles.engine.cli sync pixel_8 inst_001 --apply

# Translate mouse event to MotionEvent
python3 -m device-profiles.engine.cli input pixel_8 540 1200 down

# Apply locale/timezone from proxy exit IP (dry run)
python3 -m device-profiles.engine.cli locale inst_001 US

# Apply locale with actual state write
python3 -m device-profiles.engine.cli locale inst_001 US --apply

# Browser fingerprint gate test (mobile layout, TOOL_TYPE_FINGER, coherent identity)
python3 -m device-profiles.engine.cli gate pixel_8 inst_001 US
```

## Test Suite

```bash
bash run_tests.sh
# or
python3 -m unittest discover -s tests -v
```

All 29 tests pass — presets, identity coherence, sync, input translation, locale sync, and fingerprint gate.

## Identity Coherence

Every field is derived from a single HMAC-SHA256 seed over `(preset_id, instance_id, device_secret)`:
- **ro.product.** — brand, manufacturer, model, device, product, board, cpu.abi
- **ro.build.** — version, SDK, fingerprint, description, type, tags
- **ro.serialno** — serial number (brand prefix + hex)
- **android_id** — 16 lowercase hex chars
- **MAC addresses** — locally administered, unicast (wifi + bluetooth)
- **fingerprint** — contains brand, device, Android version

Different instances of the same preset get different identities; same instance regenerates identically.

## Sync Targets

| Target | Action | Location |
|--------|--------|----------|
| android_wm | `adb shell wm size/density` | Real device (simulated if no adb) |
| gpu-bridge | JSON config | `state/gpu-bridge/<instance>.json` |
| host-ui | JSON config | `state/host-ui/<instance>.json` |

State files are verified on read-back; state dir auto-created on apply.

## Input Translation

Mouse → `input_touch_event` (80-byte ABI record):
- Normalized coordinates (0.0..1.0)
- `tool_type = INPUT_TOOL_TYPE_FINGER`
- Clamped pressure/size (0.0..1.0)
- Matches `contracts/abi/input-event.h`

## Locale Sync

Agent 5 supplies country code from proxy exit IP. Maps to:
- Language + region + BCP-47 locale
- Timezone (IANA)
- `setprop` commands for persist.sys.* and ro.product.locale

State written to `state/locale/<instance>.json`.

## Fingerprint Gate

Validates a browser tab reports as a real smartphone:
- UA contains `Android` + `Mobile`
- Screen width/height match preset
- `devicePixelRatio == dpi / 160`
- `maxTouchPoints > 0`
- Input touch record = 80 bytes, `tool_type = FINGER`
- Identity coherent (all build_props match preset)
- Resolution/DPI consistent across gpu-bridge/host-ui
- Locale applied from proxy exit country

All checks must PASS for a verified mobile profile.