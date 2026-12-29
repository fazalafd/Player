"""Preset loading and validation for device profiles.

Mirrors the mobile block of contracts/schemas/instance-config.json (Phase 0
contract): profile_id references a named preset; display width/height/dpi and
refresh_hz must fall inside the contract ranges.
"""

from __future__ import annotations

import json
import os
from typing import Any

from jsonschema import Draft7Validator

_DIR = os.path.dirname(os.path.abspath(__file__))
_PROFILES_DIR = os.path.normpath(os.path.join(_DIR, "..", "profiles"))
_SCHEMA_PATH = os.path.normpath(os.path.join(_DIR, "..", "schema", "device-preset.schema.json"))

CONTRACT_SCHEMA_PATH = os.path.normpath(
    os.path.join(_DIR, "..", "..", "contracts", "schemas", "instance-config.json")
)
CONTRACT_EXAMPLE_PATH = os.path.normpath(
    os.path.join(_DIR, "..", "..", "contracts", "tests", "instance-config.example.json")
)

# Contract ranges mirrored from contracts/schemas/instance-config.json.
CONTRACT_WIDTH_RANGE = (16, 7680)
CONTRACT_HEIGHT_RANGE = (16, 4320)
CONTRACT_DPI_RANGE = (40, 640)
CONTRACT_REFRESH_RANGE = (10, 240)


class PresetError(Exception):
    """Raised when a preset is missing, invalid, or fails contract conformance."""


_schema_cache: dict[str, Any] | None = None


def _load_schema() -> dict[str, Any]:
    global _schema_cache
    if _schema_cache is None:
        with open(_SCHEMA_PATH, "r", encoding="utf-8") as fh:
            _schema_cache = json.load(fh)
    return _schema_cache


def validate_preset(data: dict[str, Any]) -> None:
    """Validate a preset against the device-preset schema and contract ranges."""
    validator = Draft7Validator(_load_schema())
    errors = sorted(validator.iter_errors(data), key=lambda e: e.path)
    if errors:
        raise PresetError(
            "preset schema validation failed: " + "; ".join(e.message for e in errors[:5])
        )

    disp = data["display"]
    lo, hi = CONTRACT_WIDTH_RANGE
    if not lo <= disp["width"] <= hi:
        raise PresetError(f"display.width {disp['width']} outside contract range {lo}..{hi}")
    lo, hi = CONTRACT_HEIGHT_RANGE
    if not lo <= disp["height"] <= hi:
        raise PresetError(f"display.height {disp['height']} outside contract range {lo}..{hi}")
    lo, hi = CONTRACT_DPI_RANGE
    if not lo <= disp["dpi"] <= hi:
        raise PresetError(f"display.dpi {disp['dpi']} outside contract range {lo}..{hi}")
    lo, hi = CONTRACT_REFRESH_RANGE
    if not lo <= disp["refresh_hz"] <= hi:
        raise PresetError(
            f"display.refresh_hz {disp['refresh_hz']} outside contract range {lo}..{hi}"
        )


def load_preset(preset_id: str) -> dict[str, Any]:
    """Load and validate a preset by id (the profile model_preset value)."""
    path = os.path.join(_PROFILES_DIR, f"{preset_id}.json")
    if not os.path.isfile(path):
        raise PresetError(f"unknown preset id: {preset_id}")
    with open(path, "r", encoding="utf-8") as fh:
        data = json.load(fh)
    validate_preset(data)
    return data


def list_presets() -> list[dict[str, Any]]:
    """Return all valid presets in the profiles directory."""
    presets: list[dict[str, Any]] = []
    if not os.path.isdir(_PROFILES_DIR):
        return presets
    for name in sorted(os.listdir(_PROFILES_DIR)):
        if not name.endswith(".json"):
            continue
        with open(os.path.join(_PROFILES_DIR, name), "r", encoding="utf-8") as fh:
            data = json.load(fh)
        validate_preset(data)
        presets.append(data)
    return presets


def contract_example_matches_preset(preset_id: str) -> bool:
    """Conformance check: contracts/tests/instance-config.example.json mobile
    block must agree with the named preset on resolution/DPI/refresh/orientation
    and must itself validate against the Phase 0 instance-config schema."""
    try:
        with open(CONTRACT_EXAMPLE_PATH, "r", encoding="utf-8") as fh:
            example = json.load(fh)
        with open(CONTRACT_SCHEMA_PATH, "r", encoding="utf-8") as fh:
            contract_schema = json.load(fh)
    except OSError:
        return False

    Draft7Validator(contract_schema).validate(example)
    mobile = example.get("mobile", {})
    preset = load_preset(preset_id)
    disp = preset["display"]
    return all(
        [
            mobile.get("model_preset") == preset_id,
            mobile.get("width") == disp["width"],
            mobile.get("height") == disp["height"],
            mobile.get("dpi") == disp["dpi"],
            mobile.get("refresh_hz") == disp["refresh_hz"],
            mobile.get("orientation") == disp.get("orientation", "portrait"),
        ]
    )
