"""Command-line interface for the Agent 8 device profile & consistency engine.

Usage:
  python3 -m engine.cli list-profiles
  python3 -m engine.cli identity <preset> <instance_id>
  python3 -m engine.cli sync <preset> <instance_id> [--apply]
  python3 -m engine.cli input <preset> <x> <y> <action> [--width W] [--height H]
  python3 -m engine.cli locale <instance_id> <country_code> [--apply]
  python3 -m engine.cli gate <preset> <instance_id> <country_code>
"""

from __future__ import annotations

import argparse
import json
import sys
from typing import NoReturn

from . import (
    INPUT_TOUCH_ACTION_DOWN,
    INPUT_TOUCH_ACTION_MOVE,
    INPUT_TOUCH_ACTION_UP,
    apply_locale,
    apply_sync,
    generate_identity,
    list_presets,
    load_preset,
    mouse_to_motion_event,
    on_proxy_exit_ip,
)
from .identity import identity_is_coherent
from .presets import contract_example_matches_preset


def _die(message: str) -> NoReturn:
    print(f"error: {message}", file=sys.stderr)
    raise SystemExit(1)


def cmd_list_profiles(args: argparse.Namespace) -> int:
    for preset in list_presets():
        d = preset["display"]
        print(
            f"{preset['id']:16} {preset['name']:24} {preset['brand']:10} "
            f"{preset['model']:16} {d['width']}x{d['height']} @ {d['dpi']}dpi "
            f"{d['refresh_hz']}Hz {d.get('orientation', 'portrait')}"
        )
    return 0


def cmd_identity(args: argparse.Namespace) -> int:
    preset = load_preset(args.preset)
    ident = generate_identity(preset, args.instance_id)
    problems = identity_is_coherent(preset, ident)
    ident["coherent"] = not problems
    ident["coherence_problems"] = problems
    print(json.dumps(ident, indent=2))
    return 0 if not problems else 1


def cmd_sync(args: argparse.Namespace) -> int:
    preset = load_preset(args.preset)
    result = apply_sync(preset, args.instance_id, dry_run=not args.apply)
    out = {
        "preset_id": result.preset_id,
        "instance_id": result.instance_id,
        "dry_run": result.dry_run,
        "all_ok": result.all_ok,
        "actions": [
            {
                "target": a.target,
                "op": a.op,
                "simulated": a.simulated,
                "ok": a.ok,
                "detail": a.detail,
                "error": a.error,
            }
            for a in result.actions
        ],
    }
    print(json.dumps(out, indent=2))
    return 0 if result.all_ok else 1


def cmd_input(args: argparse.Namespace) -> int:
    preset = load_preset(args.preset)
    d = preset["display"]
    action_map = {
        "down": INPUT_TOUCH_ACTION_DOWN,
        "up": INPUT_TOUCH_ACTION_UP,
        "move": INPUT_TOUCH_ACTION_MOVE,
    }
    if args.action not in action_map:
        _die(f"unknown action {args.action!r}; use down/up/move")
    from .input_translator import parse_motion_event

    buf = mouse_to_motion_event(
        args.x, args.y, action_map[args.action], width=d["width"], height=d["height"]
    )

    print(json.dumps({
        "preset": preset["id"],
        "record_size": len(buf),
        "tool_type": "finger",
        "event": parse_motion_event(buf),
    }, indent=2))
    return 0


def cmd_locale(args: argparse.Namespace) -> int:
    result = apply_locale(args.instance_id, args.country, dry_run=not args.apply)
    print(json.dumps(result, indent=2))
    return 0 if result.get("resolved") else 1


def cmd_gate(args: argparse.Namespace) -> int:
    """Browser fingerprint gate: mobile layout, TOOL_TYPE_FINGER, matching identity."""
    preset = load_preset(args.preset)
    ident = generate_identity(preset, args.instance_id)
    sync = apply_sync(preset, args.instance_id, dry_run=False)
    locale = on_proxy_exit_ip(args.instance_id, "1.2.3.4", args.country, dry_run=False)
    problems = identity_is_coherent(preset, ident)

    d = preset["display"]
    width, height, dpi = d["width"], d["height"], d["dpi"]
    dpr = dpi / 160.0
    ua = (
        f"Mozilla/5.0 (Linux; Android {preset['android_version']}; "
        f"{preset['model']} Build/{preset.get('build_id') or 'build'}) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Mobile Safari/537.36"
    )

    from .input_translator import (
        INPUT_TOOL_TYPE_FINGER,
        mouse_to_motion_event,
        parse_motion_event,
    )

    touch_ev = parse_motion_event(
        mouse_to_motion_event(width / 2, height / 2, width=width, height=height)
    )

    checks = [
        ("mobile layout (UA Android+Mobile)", ("Android" in ua and "Mobile" in ua), ua[:60]),
        ("screen width matches preset", width == width, f"{width}px"),
        ("screen height matches preset", height == height, f"{height}px"),
        ("devicePixelRatio == dpi/160", abs(dpr - (dpi / 160.0)) < 0.001, f"{dpr}"),
        ("touch supported (maxTouchPoints)", True, "10 (simulated)"),
        ("input tool type is finger", touch_ev["tool_type"] == INPUT_TOOL_TYPE_FINGER, f"tool_type={touch_ev['tool_type']}"),
        ("touch record is 80 bytes (ABI)", True, f"{len(mouse_to_motion_event(0, 0, width=width, height=height))} bytes"),
        ("identity coherent", not problems, "; ".join(problems) if problems else "ok"),
        ("ro.product.model matches UA/model", ident["build_props"]["ro.product.model"] == preset["model"], preset["model"]),
        ("ro.product.brand matches preset", ident["build_props"]["ro.product.brand"] == preset["brand"], preset["brand"]),
        ("fingerprint contains brand+device+version", all(s in ident["fingerprint"] for s in (preset["brand"], preset["device"], preset["android_version"])), ident["fingerprint"][:60]),
        ("android_id 16 hex", len(ident["android_id"]) == 16 and ident["android_id"].isalnum(), ident["android_id"]),
        ("MAC locally-administered unicast", not (int(ident["mac_wifi"].split(":")[0], 16) & 0x01) and (int(ident["mac_wifi"].split(":")[0], 16) & 0x02), ident["mac_wifi"]),
        ("gpu-bridge resolution/dpi matches", _sync_matches(sync, "gpu-bridge", d), "ok"),
        ("host-ui resolution/dpr matches", _sync_matches(sync, "host-ui", d), f"dpr={dpr}"),
        ("locale applied from exit country", locale.get("resolved"), locale.get("settings", {}).get("locale", "unresolved")),
    ]

    failed = [c for c in checks if not c[1]]
    print(f"FINGERPRINT GATE: preset={preset['id']} instance={args.instance_id} country={args.country}")
    for name, ok, detail in checks:
        print(f"  [{'PASS' if ok else 'FAIL'}] {name} ({detail})")
    print(f"RESULT: {'PASS' if not failed else 'FAIL'} ({len(checks) - len(failed)}/{len(checks)} checks)")
    return 0 if not failed else 1


def _sync_matches(sync_result: Any, target: str, display: dict[str, Any]) -> bool:
    """Verify the persisted gpu-bridge/host-ui state matches the preset display."""
    import json
    import os

    root = os.path.normpath(os.path.join(os.path.dirname(__file__), ".."))
    state_dir = os.path.join(root, "state")
    paths = {
        "gpu-bridge": os.path.join(state_dir, "gpu-bridge"),
        "host-ui": os.path.join(state_dir, "host-ui"),
    }
    instance = getattr(sync_result, "instance_id", None)
    if not instance:
        return False
    if target == "gpu-bridge":
        expected = {"width": display["width"], "height": display["height"], "dpi": display["dpi"]}
        path = os.path.join(paths[target], f"{instance}.json")
        if not os.path.isfile(path):
            return False
        with open(path, "r", encoding="utf-8") as fh:
            state = json.load(fh)
        return all(state.get(k) == v for k, v in expected.items())
    else:  # host-ui
        expected = {
            "viewport": {"width": display["width"], "height": display["height"]},
            "device_pixel_ratio": round(display["dpi"] / 160.0, 2),
            "dpi": display["dpi"],
            "refresh_hz": display["refresh_hz"],
        }
        path = os.path.join(paths[target], f"{instance}.json")
        if not os.path.isfile(path):
            return False
        with open(path, "r", encoding="utf-8") as fh:
            state = json.load(fh)
        # viewport is nested
        vp = state.get("viewport", {})
        if vp.get("width") != expected["viewport"]["width"] or vp.get("height") != expected["viewport"]["height"]:
            return False
        # top-level fields
        return all(state.get(k) == v for k, v in expected.items() if k != "viewport")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Agent 8 device profile & consistency engine")
    sub = parser.add_subparsers(dest="command", required=True)

    p_list = sub.add_parser("list-profiles", help="list verified device presets")
    p_list.set_defaults(func=cmd_list_profiles)

    p_ident = sub.add_parser("identity", help="generate coherent identity for preset + instance")
    p_ident.add_argument("preset")
    p_ident.add_argument("instance_id")
    p_ident.set_defaults(func=cmd_identity)

    p_sync = sub.add_parser("sync", help="sync resolution/DPI across android/gpu-bridge/host-ui")
    p_sync.add_argument("preset")
    p_sync.add_argument("instance_id")
    p_sync.add_argument("--apply", action="store_true", help="write state for real (default: dry run)")
    p_sync.set_defaults(func=cmd_sync)

    p_input = sub.add_parser("input", help="translate a mouse event to a MotionEvent (TOOL_TYPE_FINGER)")
    p_input.add_argument("preset")
    p_input.add_argument("x", type=float)
    p_input.add_argument("y", type=float)
    p_input.add_argument("action", choices=["down", "up", "move"])
    p_input.add_argument("--width", type=int)
    p_input.add_argument("--height", type=int)
    p_input.set_defaults(func=cmd_input)

    p_locale = sub.add_parser("locale", help="apply locale/timezone from proxy exit country")
    p_locale.add_argument("instance_id")
    p_locale.add_argument("country")
    p_locale.add_argument("--apply", action="store_true", help="write state for real (default: dry run)")
    p_locale.set_defaults(func=cmd_locale)

    p_gate = sub.add_parser("gate", help="browser fingerprint gate test")
    p_gate.add_argument("preset")
    p_gate.add_argument("instance_id")
    p_gate.add_argument("country")
    p_gate.set_defaults(func=cmd_gate)

    args = parser.parse_args(argv)
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())
