"""Resolution/DPI sync across Android (wm size/density), gpu-bridge and host-ui.

File-backed targets (gpu-bridge, host-ui) are written to state/ and verified
by re-reading. The Android target runs `adb shell wm size/density` when a real
device is attached; otherwise it is recorded as simulated so the engine stays
usable in headless CI.
"""

from __future__ import annotations

import json
import os
import shutil
import subprocess
from dataclasses import dataclass, field
from typing import Any

_DIR = os.path.dirname(os.path.abspath(__file__))
_ROOT = os.path.normpath(os.path.join(_DIR, ".."))
STATE_DIR = os.path.join(_ROOT, "state")
GPU_BRIDGE_DIR = os.path.join(STATE_DIR, "gpu-bridge")
HOST_UI_DIR = os.path.join(STATE_DIR, "host-ui")


@dataclass
class SyncAction:
    target: str
    op: str
    detail: dict[str, Any]
    simulated: bool = False
    ok: bool = False
    error: str = ""


@dataclass
class SyncResult:
    preset_id: str
    instance_id: str
    dry_run: bool
    actions: list[SyncAction] = field(default_factory=list)

    @property
    def applied(self) -> list[SyncAction]:
        return [a for a in self.actions if a.ok and not a.simulated]

    @property
    def simulated_actions(self) -> list[SyncAction]:
        return [a for a in self.actions if a.simulated]

    @property
    def all_ok(self) -> bool:
        return all(a.ok for a in self.actions)


def _adb_device_attached() -> bool:
    if shutil.which("adb") is None:
        return False
    try:
        out = subprocess.run(
            ["adb", "devices"], capture_output=True, text=True, timeout=5
        ).stdout
    except (OSError, subprocess.SubprocessError):
        return False
    return any(
        line.strip() and "\tdevice" in line and not line.startswith("List of devices")
        for line in out.splitlines()
    )


class SyncPlanner:
    """Builds the sync plan for a preset + instance (display geometry only)."""

    def __init__(self, preset: dict[str, Any]) -> None:
        self.preset = preset
        self.display = preset["display"]

    def plan(self, instance_id: str) -> list[dict[str, Any]]:
        d = self.display
        width, height = d["width"], d["height"]
        dpi = d["dpi"]
        refresh = d["refresh_hz"]
        dpr = round(dpi / 160.0, 2)
        return [
            {
                "target": "android_wm",
                "op": "wm size",
                "command": ["adb", "shell", "wm", "size", f"{width}x{height}"],
                "detail": {"width": width, "height": height},
                "kind": "exec",
            },
            {
                "target": "android_wm",
                "op": "wm density",
                "command": ["adb", "shell", "wm", "density", str(dpi)],
                "detail": {"dpi": dpi},
                "kind": "exec",
            },
            {
                "target": "gpu_bridge",
                "op": "write config",
                "path": os.path.join(GPU_BRIDGE_DIR, f"{instance_id}.json"),
                "detail": {"width": width, "height": height, "dpi": dpi, "refresh_hz": refresh},
                "content": {
                    "instance_id": instance_id,
                    "width": width,
                    "height": height,
                    "dpi": dpi,
                    "refresh_hz": refresh,
                    "format": "RGBA8888",
                    "orientation": d.get("orientation", "portrait"),
                },
                "kind": "write",
            },
            {
                "target": "host_ui",
                "op": "write config",
                "path": os.path.join(HOST_UI_DIR, f"{instance_id}.json"),
                "detail": {"width": width, "height": height, "dpi": dpi, "refresh_hz": refresh},
                "content": {
                    "instance_id": instance_id,
                    "viewport": {"width": width, "height": height},
                    "device_pixel_ratio": dpr,
                    "dpi": dpi,
                    "refresh_hz": refresh,
                    "orientation": d.get("orientation", "portrait"),
                    "touch": True,
                    "tool_type": "finger",
                },
                "kind": "write",
            },
        ]


def apply_sync(
    preset: dict[str, Any], instance_id: str, dry_run: bool = True
) -> SyncResult:
    """Execute (or simulate when dry_run) the sync plan; verify written state."""
    result = SyncResult(
        preset_id=preset["id"], instance_id=instance_id, dry_run=dry_run
    )
    for item in SyncPlanner(preset).plan(instance_id):
        action = SyncAction(target=item["target"], op=item["op"], detail=item["detail"])
        try:
            if item["kind"] == "write":
                if dry_run:
                    action.simulated = True
                    action.ok = True
                    action.error = "dry run: would write config"
                else:
                    os.makedirs(os.path.dirname(item["path"]), exist_ok=True)
                    payload = dict(item["content"])
                    payload["synced_at"] = _utcnow()
                    with open(item["path"], "w", encoding="utf-8") as fh:
                        json.dump(payload, fh, indent=2)
                        fh.write("\n")
                    action.ok = True
            elif item["kind"] == "exec":
                if _adb_device_attached() and not dry_run:
                    proc = subprocess.run(
                        item["command"], capture_output=True, text=True, timeout=15
                    )
                    action.ok = proc.returncode == 0
                    if not action.ok:
                        action.error = proc.stderr.strip() or "non-zero exit"
                else:
                    action.simulated = True
                    action.ok = True
                    action.error = (
                        "dry run: would execute adb"
                        if dry_run
                        else "no adb device attached: simulated"
                    )
        except (OSError, subprocess.SubprocessError) as exc:
            action.ok = False
            action.error = f"{type(exc).__name__}: {exc}"
        result.actions.append(action)

    if not dry_run:
        ok, problems = verify_sync(preset, instance_id)
        if not ok:
            result.actions.append(
                SyncAction(
                    target="verifier",
                    op="verify state",
                    detail={"problems": problems},
                    ok=False,
                    error="; ".join(problems),
                )
            )
    return result


def verify_sync(preset: dict[str, Any], instance_id: str) -> tuple[bool, list[str]]:
    """Re-read gpu-bridge and host-ui state; return (ok, problems)."""
    d = preset["display"]
    problems: list[str] = []
    expected_gpu = {
        "width": d["width"],
        "height": d["height"],
        "dpi": d["dpi"],
        "refresh_hz": d["refresh_hz"],
    }
    # host-ui nests geometry under "viewport" and carries device_pixel_ratio.
    expected_ui = {
        "device_pixel_ratio": round(d["dpi"] / 160.0, 2),
        "dpi": d["dpi"],
        "refresh_hz": d["refresh_hz"],
    }
    checks = [
        ("gpu-bridge", os.path.join(GPU_BRIDGE_DIR, f"{instance_id}.json"), expected_gpu, False),
        ("host-ui", os.path.join(HOST_UI_DIR, f"{instance_id}.json"), expected_ui, True),
    ]
    for label, path, expected, nested_viewport in checks:
        if not os.path.isfile(path):
            problems.append(f"{label}: state file missing ({path})")
            continue
        with open(path, "r", encoding="utf-8") as fh:
            state = json.load(fh)
        if nested_viewport:
            vp = state.get("viewport", {})
            if vp.get("width") != expected_gpu["width"]:
                problems.append(f"{label}: viewport.width = {vp.get('width')!r}, expected {expected_gpu['width']!r}")
            if vp.get("height") != expected_gpu["height"]:
                problems.append(f"{label}: viewport.height = {vp.get('height')!r}, expected {expected_gpu['height']!r}")
        for key, value in expected.items():
            if state.get(key) != value:
                problems.append(f"{label}: {key} = {state.get(key)!r}, expected {value!r}")
    return (len(problems) == 0, problems)


def _utcnow() -> str:
    from datetime import datetime, timezone

    return datetime.now(timezone.utc).isoformat()
