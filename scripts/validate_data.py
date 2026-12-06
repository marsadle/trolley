#!/usr/bin/env python3
"""Validate Trolley's bundled data files (stdlib only).

Usage: python3 scripts/validate_data.py
Exits non-zero and lists every problem found.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "custom_components" / "trolley" / "data"

REQUIRED_SECTIONS = [
    "fruit_veg", "bakery", "meat_fish", "dairy_eggs", "chilled", "frozen",
    "food_cupboard", "breakfast", "world_foods", "snacks_sweets", "drinks",
    "alcohol", "baby", "health_beauty", "household", "pets", "other",
]
LOYALTY_FORMATS = {"qr", "code128", "ean13", "ean8", "upca", "code39", "aztec"}
ID_RE = re.compile(r"^[a-z][a-z0-9_]*$")
ICON_RE = re.compile(r"^mdi:[a-z0-9]+(-[a-z0-9]+)*$")
COLOR_RE = re.compile(r"^#[0-9a-f]{6}$")
# Keys are matched after the categoriser lowercases and strips punctuation,
# so they may contain only lowercase letters, digits and single spaces.
KEY_RE = re.compile(r"^[a-z0-9]+( [a-z0-9]+)*$")
TOKEN_RE = re.compile(r"^[a-z0-9]+$")

errors: list[str] = []


def err(msg: str) -> None:
    errors.append(msg)


def load(name: str):
    path = DATA / name
    try:
        with path.open(encoding="utf-8") as fh:
            return json.load(fh)
    except (OSError, json.JSONDecodeError) as exc:
        err(f"{name}: cannot load: {exc}")
        return None


def check_sections(sections) -> list[str]:
    if not isinstance(sections, list) or not sections:
        err("sections.json: must be a non-empty array")
        return []
    ids: list[str] = []
    for i, sec in enumerate(sections):
        if not isinstance(sec, dict):
            err(f"sections.json[{i}]: not an object")
            continue
        sid, name, icon = sec.get("id"), sec.get("name"), sec.get("icon")
        if not isinstance(sid, str) or not ID_RE.match(sid):
            err(f"sections.json[{i}]: bad id {sid!r}")
            continue
        if sid in ids:
            err(f"sections.json: duplicate id {sid!r}")
        ids.append(sid)
        if not isinstance(name, str) or not name.strip() or name != name.strip():
            err(f"sections.json[{sid}]: bad name {name!r}")
        if not isinstance(icon, str) or not ICON_RE.match(icon):
            err(f"sections.json[{sid}]: bad icon {icon!r}")
    missing = [s for s in REQUIRED_SECTIONS if s not in ids]
    if missing:
        err(f"sections.json: missing required ids {missing}")
    if ids and ids[-1] != "other":
        err("sections.json: 'other' must be last")
    return ids


def check_products(products, section_ids: set[str]) -> tuple[int, int]:
    if not isinstance(products, dict):
        err("products.json: must be an object")
        return 0, 0
    if products.get("version") != 1:
        err(f"products.json: version must be 1, got {products.get('version')!r}")
    prods = products.get("products")
    kws = products.get("keywords")
    if not isinstance(prods, dict) or not prods:
        err("products.json: 'products' must be a non-empty object")
        prods = {}
    if not isinstance(kws, dict) or not kws:
        err("products.json: 'keywords' must be a non-empty object")
        kws = {}
    for key, sec in prods.items():
        if not KEY_RE.match(key):
            err(f"products: key {key!r} must be lowercase, stripped, without punctuation")
        if sec not in section_ids:
            err(f"products: {key!r} maps to unknown section {sec!r}")
    for key, sec in kws.items():
        if not TOKEN_RE.match(key):
            err(f"keywords: {key!r} must be a single lowercase token")
        if sec not in section_ids:
            err(f"keywords: {key!r} maps to unknown section {sec!r}")
    return len(prods), len(kws)


def check_shops(shops, section_ids: list[str]) -> int:
    if not isinstance(shops, list) or not shops:
        err("shops.json: must be a non-empty array")
        return 0
    seen: set[str] = set()
    expected = sorted(section_ids)
    for i, shop in enumerate(shops):
        if not isinstance(shop, dict):
            err(f"shops.json[{i}]: not an object")
            continue
        sid = shop.get("id")
        label = f"shops.json[{sid or i}]"
        if not isinstance(sid, str) or not ID_RE.match(sid):
            err(f"{label}: bad id {sid!r}")
        elif sid in seen:
            err(f"shops.json: duplicate shop id {sid!r}")
        else:
            seen.add(sid)
        name = shop.get("name")
        if not isinstance(name, str) or not name.strip():
            err(f"{label}: bad name {name!r}")
        if not isinstance(shop.get("icon"), str) or not ICON_RE.match(shop["icon"]):
            err(f"{label}: bad icon {shop.get('icon')!r}")
        if not isinstance(shop.get("color"), str) or not COLOR_RE.match(shop["color"]):
            err(f"{label}: color must be lowercase #rrggbb, got {shop.get('color')!r}")
        order = shop.get("section_order")
        if not isinstance(order, list):
            err(f"{label}: section_order must be a list")
        else:
            if len(order) != len(set(order)):
                dups = sorted({s for s in order if order.count(s) > 1})
                err(f"{label}: section_order has duplicates {dups}")
            if sorted(order) != expected:
                missing = sorted(set(section_ids) - set(order))
                extra = sorted(set(order) - set(section_ids))
                err(f"{label}: section_order is not a permutation of all sections "
                    f"(missing {missing}, unknown {extra})")
        if "loyalty" not in shop:
            err(f"{label}: 'loyalty' key missing (use null for none)")
            continue
        loyalty = shop["loyalty"]
        if loyalty is None:
            continue
        if not isinstance(loyalty, dict):
            err(f"{label}: loyalty must be an object or null")
            continue
        if not isinstance(loyalty.get("name"), str) or not loyalty["name"].strip():
            err(f"{label}: loyalty.name missing")
        if loyalty.get("format") not in LOYALTY_FORMATS:
            err(f"{label}: loyalty.format {loyalty.get('format')!r} not in {sorted(LOYALTY_FORMATS)}")
        if not isinstance(loyalty.get("static"), bool):
            err(f"{label}: loyalty.static must be a bool")
        if "note" in loyalty and not isinstance(loyalty["note"], str):
            err(f"{label}: loyalty.note must be a string")
    return len(shops)


def main() -> int:
    sections = load("sections.json")
    products = load("products.json")
    shops = load("shops.json")
    section_ids = check_sections(sections) if sections is not None else []
    n_products = n_keywords = n_shops = 0
    if products is not None:
        n_products, n_keywords = check_products(products, set(section_ids))
    if shops is not None:
        n_shops = check_shops(shops, section_ids)

    if errors:
        print(f"FAILED: {len(errors)} problem(s)")
        for e in errors:
            print(f"  - {e}")
        return 1
    print(f"OK: {len(section_ids)} sections, {n_products} products, "
          f"{n_keywords} keywords, {n_shops} shops")
    return 0


if __name__ == "__main__":
    sys.exit(main())
