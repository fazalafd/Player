"""Locale/timezone sync hooks keyed on proxy exit IP country.

Agent 5 owns the proxy exit IP and resolves it to a country code; this module
maps country -> (language, region, timezone, locale) and applies the result as
system-property-style hooks (written to state/locale/<instance>.json, plus the
setprop commands that would be issued on a real device via adb).

No IP-to-geo lookup is performed here: country codes must come from Agent 5's
proxy layer, so identity never drifts from the actual exit location.
"""

from __future__ import annotations

import json
import os
from datetime import datetime, timezone
from typing import Any

_DIR = os.path.dirname(os.path.abspath(__file__))
_ROOT = os.path.normpath(os.path.join(_DIR, ".."))
LOCALE_DIR = os.path.join(_ROOT, "state", "locale")

# country code -> (language, region, timezone, BCP-47 locale)
COUNTRY_LOCALE: dict[str, tuple[str, str, str, str]] = {
    "US": ("en", "US", "America/New_York", "en-US"),
    "GB": ("en", "GB", "Europe/London", "en-GB"),
    "DE": ("de", "DE", "Europe/Berlin", "de-DE"),
    "FR": ("fr", "FR", "Europe/Paris", "fr-FR"),
    "JP": ("ja", "JP", "Asia/Tokyo", "ja-JP"),
    "KR": ("ko", "KR", "Asia/Seoul", "ko-KR"),
    "CA": ("en", "CA", "America/Toronto", "en-CA"),
    "AU": ("en", "AU", "Australia/Sydney", "en-AU"),
    "IN": ("en", "IN", "Asia/Kolkata", "en-IN"),
    "BR": ("pt", "BR", "America/Sao_Paulo", "pt-BR"),
    "MX": ("es", "MX", "America/Mexico_City", "es-MX"),
    "IT": ("it", "IT", "Europe/Rome", "it-IT"),
    "ES": ("es", "ES", "Europe/Madrid", "es-ES"),
    "NL": ("nl", "NL", "Europe/Amsterdam", "nl-NL"),
    "SE": ("sv", "SE", "Europe/Stockholm", "sv-SE"),
    "CH": ("de", "CH", "Europe/Zurich", "de-CH"),
    "SG": ("en", "SG", "Asia/Singapore", "en-SG"),
}


def resolve_locale(country_code: str) -> dict[str, str] | None:
    """Map a country code (from Agent 5 / proxy exit IP) to locale settings."""
    key = country_code.upper()
    if key not in COUNTRY_LOCALE:
        return None
    language, region, tz, locale = COUNTRY_LOCALE[key]
    return {
        "country": key,
        "language": language,
        "region": region,
        "timezone": tz,
        "locale": locale,
    }


def _utcnow() -> str:
    return datetime.now(timezone.utc).isoformat()


def apply_locale(
    instance_id: str, country_code: str, dry_run: bool = True
) -> dict[str, Any]:
    """Resolve and record locale/timezone for an instance.

    Returns the applied settings plus the setprop commands that would be
    issued on a real device (persist.sys.language/region, persist.sys.timezone,
    ro.product.locale). When dry_run, state is not written.
    """
    settings = resolve_locale(country_code)
    if settings is None:
        return {
            "instance_id": instance_id,
            "country": country_code,
            "resolved": False,
            "settings": None,
            "setprop": [],
            "dry_run": dry_run,
            "applied": False,
        }

    language = settings["language"]
    region = settings["region"]
    tz = settings["timezone"]
    locale = settings["locale"]
    setprop = [
        f"setprop persist.sys.language {language}",
        f"setprop persist.sys.country {region}",
        f"setprop persist.sys.locale {locale}",
        f"setprop persist.sys.timezone {tz}",
        f"setprop ro.product.locale {locale}",
    ]

    result: dict[str, Any] = {
        "instance_id": instance_id,
        "country": settings["country"],
        "resolved": True,
        "settings": settings,
        "setprop": setprop,
        "dry_run": dry_run,
        "applied": not dry_run,
    }

    if not dry_run:
        os.makedirs(LOCALE_DIR, exist_ok=True)
        state_path = os.path.join(LOCALE_DIR, f"{instance_id}.json")
        with open(state_path, "w", encoding="utf-8") as fh:
            json.dump({**result, "applied_at": _utcnow()}, fh, indent=2)
            fh.write("\n")
        result["state_path"] = state_path
    return result


def on_proxy_exit_ip(
    instance_id: str, ip: str, country_code: str | None = None, dry_run: bool = True
) -> dict[str, Any]:
    """Hook for Agent 5 coordination: apply locale/timezone from proxy exit IP.

    `ip` is recorded for audit; `country_code` is supplied by Agent 5's geo
    resolution of the exit IP. Returns the apply_locale result plus the ip.
    """
    result = apply_locale(instance_id, country_code or "", dry_run=dry_run)
    result["exit_ip"] = ip
    if country_code is None:
        result["resolved"] = False
        result["settings"] = None
        result["error"] = "country code not supplied by Agent 5; skipping locale sync"
    return result
