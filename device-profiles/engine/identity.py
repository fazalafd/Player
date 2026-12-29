"""Deterministic, coherent device identity generation.

Every identity field is derived from a single HMAC-SHA256 seed over
(preset_id, instance_id, device_secret), so ro.product.*, fingerprint,
android_id, MAC and serial are mutually consistent for a given preset +
instance and stable across regenerations. Different instances of the same
preset get different identities; two runs of the same instance get identical
identities.
"""

from __future__ import annotations

import hashlib
import hmac
from typing import Any

IDENTITY_KEY = b"android-player-device-identity-v1"
CPU_ABI = "arm64-v8a"


def _seed(preset: dict[str, Any], instance_id: str) -> bytes:
    msg = f"{preset['id']}|{instance_id}|{preset['device_secret']}".encode("utf-8")
    return hmac.new(IDENTITY_KEY, msg, hashlib.sha256).digest()


def _derive(seed: bytes, label: str, n: int) -> bytes:
    return hmac.new(seed, f"identity-{label}".encode("utf-8"), hashlib.sha256).digest()[:n]


def _mac_bytes(preset: dict[str, Any], seed: bytes, label: str) -> bytes:
    oui = [int(b, 16) for b in preset["mac_oui"].split(":")]
    derived = _derive(seed, label, 3)
    # Locally administered, unicast: clear multicast bit, set locally-administered bit.
    first = (oui[0] & 0xFC) | 0x02
    return bytes([first, oui[1], oui[2], derived[0], derived[1], derived[2]])


def generate_identity(preset: dict[str, Any], instance_id: str) -> dict[str, Any]:
    """Generate a coherent identity manifest for preset + instance_id."""
    seed = _seed(preset, instance_id)
    serial_bytes = _derive(seed, "serial", 6)
    android_id_bytes = _derive(seed, "android_id", 8)
    fp_hash = _derive(seed, "fingerprint", 4)
    mac_wifi = _mac_bytes(preset, seed, "mac_wifi")
    mac_bt = _mac_bytes(preset, seed, "mac_bt")

    build_id = preset.get("build_id") or "build"
    fingerprint = (
        f"{preset['brand']}/{preset['device']}/{preset['device']}:"
        f"{preset['android_version']}/{build_id}/{fp_hash.hex()}:user/release-keys"
    )
    build_description = (
        f"{preset['device']}-user {preset['android_version']} {build_id} "
        f"{fp_hash.hex()} release-keys"
    )

    serial = f"{preset['brand'].upper()[:4]}{serial_bytes.hex().upper()}"
    android_id = android_id_bytes.hex()
    mac_wifi_str = ":".join(f"{b:02X}" for b in mac_wifi)
    mac_bt_str = ":".join(f"{b:02X}" for b in mac_bt)

    build_props = {
        "ro.product.brand": preset["brand"],
        "ro.product.manufacturer": preset["manufacturer"],
        "ro.product.model": preset["model"],
        "ro.product.device": preset["device"],
        "ro.product.name": preset["product"],
        "ro.product.board": preset["board"],
        "ro.product.cpu.abi": CPU_ABI,
        "ro.build.version.release": preset["android_version"],
        "ro.build.version.sdk": str(preset["api_level"]),
        "ro.build.fingerprint": fingerprint,
        "ro.build.description": build_description,
        "ro.build.type": "user",
        "ro.build.tags": "release-keys",
        "ro.serialno": serial,
        "ro.boot.serialno": serial,
        "net.bt.name": preset["model"],
    }

    return {
        "preset_id": preset["id"],
        "instance_id": instance_id,
        "seed": seed.hex(),
        "android_id": android_id,
        "serial": serial,
        "mac_wifi": mac_wifi_str,
        "mac_bt": mac_bt_str,
        "fingerprint": fingerprint,
        "build_description": build_description,
        "build_props": build_props,
    }


def identity_is_coherent(preset: dict[str, Any], identity: dict[str, Any]) -> list[str]:
    """Return a list of human-readable coherence problems (empty = coherent)."""
    problems: list[str] = []
    props = identity["build_props"]
    if props["ro.product.brand"] != preset["brand"]:
        problems.append("ro.product.brand does not match preset brand")
    if props["ro.product.model"] != preset["model"]:
        problems.append("ro.product.model does not match preset model")
    if props["ro.product.device"] != preset["device"]:
        problems.append("ro.product.device does not match preset device")
    if preset["device"] not in identity["fingerprint"]:
        problems.append("fingerprint does not contain device codename")
    if preset["brand"] not in identity["fingerprint"]:
        problems.append("fingerprint does not contain brand")
    if preset["android_version"] not in identity["fingerprint"]:
        problems.append("fingerprint does not contain android version")
    if len(identity["android_id"]) != 16 or any(c not in "0123456789abcdef" for c in identity["android_id"]):
        problems.append("android_id is not 16 lowercase hex chars")
    for label, mac in (("wifi", identity["mac_wifi"]), ("bt", identity["mac_bt"])):
        first = int(mac.split(":")[0], 16)
        if first & 0x01:
            problems.append(f"{label} MAC has multicast bit set")
        if not (first & 0x02):
            problems.append(f"{label} MAC is not locally administered")
    if len(identity["serial"]) < 8:
        problems.append("serial too short")
    return problems
