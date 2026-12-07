"""Trolley data model and persistence."""

from __future__ import annotations

from collections.abc import Callable
import copy
import re
from typing import Any
import uuid

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util, slugify

from .categoriser import Categoriser, learn_key, normalise
from .const import (
    LOYALTY_FORMATS,
    OTHER_SECTION,
    SAVE_DELAY,
    STORAGE_KEY,
    STORAGE_VERSION,
    SUGGEST_LIMIT,
)

ITEM_FIELDS = ("name", "quantity", "note", "shop_id", "section_id", "done")
SHOP_FIELDS = ("name", "icon", "color", "section_order")
SECTION_FIELDS = ("name", "icon")
LOYALTY_FIELDS = ("name", "number", "format", "shop_id", "owner_only")


class TrolleyError(HomeAssistantError):
    """Raised for invalid Trolley operations (unknown ids, bad input)."""


HEX_COLOUR = re.compile(r"^#[0-9a-fA-F]{6}$")


def _check_colour(color: str | None) -> str | None:
    """Only plain #rrggbb colours: the card puts them into style attributes."""
    if color is not None and not HEX_COLOUR.match(color):
        raise TrolleyError(f"Colour must be #rrggbb, got {color!r}")
    return color


def _new_id() -> str:
    return uuid.uuid4().hex


class TrolleyStore:
    """Holds the shopping list, shops, sections and loyalty cards."""

    def __init__(
        self,
        hass: HomeAssistant,
        categoriser: Categoriser,
        preset_sections: list[dict[str, Any]],
        preset_shops: list[dict[str, Any]],
    ) -> None:
        self.hass = hass
        self.categoriser = categoriser
        self.preset_sections = preset_sections
        self.preset_shops = preset_shops
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self.data: dict[str, Any] = {}
        self._listeners: list[Callable[[], None]] = []

    # ------------------------------------------------------------------ setup

    async def async_load(self) -> None:
        """Load from disk, seeding defaults on first run."""
        stored = await self._store.async_load()
        if stored is None:
            stored = {
                "items": [],
                "shops": [],
                "sections": copy.deepcopy(self.preset_sections)
                or [{"id": OTHER_SECTION, "name": "Other", "icon": "mdi:tag"}],
                "loyalty_cards": [],
                "learned": {},
            }
        for key, default in (
            ("items", []),
            ("shops", []),
            ("sections", []),
            ("loyalty_cards", []),
            ("learned", {}),
        ):
            stored.setdefault(key, default)
        if not any(s["id"] == OTHER_SECTION for s in stored["sections"]):
            stored["sections"].append({"id": OTHER_SECTION, "name": "Other", "icon": "mdi:tag"})
        self.data = stored

    @callback
    def async_add_listener(self, listener: Callable[[], None]) -> CALLBACK_TYPE:
        """Call listener after every change. Returns an unsubscribe callback."""
        self._listeners.append(listener)

        @callback
        def remove() -> None:
            if listener in self._listeners:
                self._listeners.remove(listener)

        return remove

    @callback
    def _changed(self) -> None:
        self._store.async_delay_save(lambda: self.data, SAVE_DELAY)
        for listener in list(self._listeners):
            listener()

    # ---------------------------------------------------------------- lookups

    @property
    def items(self) -> list[dict[str, Any]]:
        return self.data["items"]

    @property
    def shops(self) -> list[dict[str, Any]]:
        return self.data["shops"]

    @property
    def sections(self) -> list[dict[str, Any]]:
        return self.data["sections"]

    @property
    def section_ids(self) -> set[str]:
        return {s["id"] for s in self.sections}

    def _find(self, collection: str, obj_id: str, kind: str) -> dict[str, Any]:
        for obj in self.data[collection]:
            if obj["id"] == obj_id:
                return obj
        raise TrolleyError(f"Unknown {kind}: {obj_id}")

    def get_item(self, item_id: str) -> dict[str, Any]:
        return self._find("items", item_id, "item")

    def get_shop(self, shop_id: str) -> dict[str, Any]:
        return self._find("shops", shop_id, "shop")

    def resolve_shop(self, value: str | None) -> str | None:
        """Accept a shop id or a shop name (case-insensitive)."""
        if not value:
            return None
        for shop in self.shops:
            if shop["id"] == value or shop["name"].lower() == value.lower():
                return shop["id"]
        raise TrolleyError(f"Unknown shop: {value}")

    def _check_section(self, section_id: str) -> str:
        if section_id not in self.section_ids:
            raise TrolleyError(f"Unknown section: {section_id}")
        return section_id

    def state_for(self, user_id: str | None) -> dict[str, Any]:
        """The state sent to a card, filtered for one user."""
        return {
            "items": self.items,
            "shops": self.shops,
            "sections": self.sections,
            "loyalty_cards": [
                c
                for c in self.data["loyalty_cards"]
                if c.get("owner") is None or c.get("owner") == user_id
            ],
            "user_id": user_id,
        }

    def open_items(self, shop_id: str | None = None) -> list[dict[str, Any]]:
        """Open items, optionally those for one shop (including 'any shop')."""
        return [
            i
            for i in self.items
            if not i["done"]
            and (shop_id is None or i.get("shop_id") in (None, shop_id))
        ]

    # ------------------------------------------------------------------ items

    async def _user_name(self, user_id: str | None) -> str | None:
        if not user_id:
            return None
        user = await self.hass.auth.async_get_user(user_id)
        return user.name if user else None

    async def async_add_item(
        self,
        name: str,
        *,
        quantity: str = "",
        note: str = "",
        shop_id: str | None = None,
        section_id: str | None = None,
        user_id: str | None = None,
        done: bool = False,
    ) -> dict[str, Any]:
        """Add an item, or reopen a matching done item."""
        name = name.strip()
        if not name:
            raise TrolleyError("Item name is empty")
        if shop_id is not None:
            self.get_shop(shop_id)
        if section_id is not None:
            self._check_section(section_id)

        key = normalise(name)
        for existing in self.items:
            if normalise(existing["name"]) == key and existing.get("shop_id") == shop_id:
                if existing["done"] and not done:
                    existing["done"] = False
                    existing["completed"] = None
                    existing["quantity"] = quantity or existing["quantity"]
                    existing["note"] = note or existing["note"]
                    existing["added_by"] = user_id or existing["added_by"]
                    existing["added_by_name"] = await self._user_name(user_id) or existing["added_by_name"]
                    existing["created"] = dt_util.utcnow().isoformat()
                    self.items.remove(existing)
                    self.items.append(existing)
                    self._changed()
                    return existing
                if not existing["done"]:
                    if quantity and quantity != existing["quantity"]:
                        existing["quantity"] = quantity
                        self._changed()
                    return existing

        item = {
            "id": _new_id(),
            "name": name,
            "quantity": quantity.strip(),
            "note": note.strip(),
            "section_id": section_id
            or self.categoriser.categorise(name, self.data["learned"], self.section_ids),
            "shop_id": shop_id,
            "done": done,
            "added_by": user_id,
            "added_by_name": await self._user_name(user_id),
            "created": dt_util.utcnow().isoformat(),
            "completed": dt_util.utcnow().isoformat() if done else None,
        }
        self.items.append(item)
        self._changed()
        return item

    @callback
    def async_update_item(self, item_id: str, **changes: Any) -> dict[str, Any]:
        """Update an item. A section change is remembered for next time."""
        item = self.get_item(item_id)
        changes = {k: v for k, v in changes.items() if k in ITEM_FIELDS}
        if "name" in changes:
            name = str(changes["name"]).strip()
            if not name:
                raise TrolleyError("Item name is empty")
            changes["name"] = name
        if changes.get("shop_id") is not None:
            self.get_shop(changes["shop_id"])
        if "section_id" in changes:
            section_id = changes["section_id"] or OTHER_SECTION
            self._check_section(section_id)
            changes["section_id"] = section_id
            if section_id != item["section_id"]:
                key = learn_key(changes.get("name", item["name"]))
                if key:
                    self.data["learned"][key] = section_id
        if "done" in changes:
            done = bool(changes["done"])
            if done != item["done"]:
                item["completed"] = dt_util.utcnow().isoformat() if done else None
            changes["done"] = done
        for key in ("quantity", "note"):
            if key in changes:
                changes[key] = (changes[key] or "").strip()
        item.update(changes)
        self._changed()
        return item

    @callback
    def async_remove_item(self, item_id: str) -> None:
        self.items.remove(self.get_item(item_id))
        self._changed()

    @callback
    def async_remove_items(self, item_ids: set[str]) -> None:
        self.data["items"] = [i for i in self.items if i["id"] not in item_ids]
        self._changed()

    @callback
    def async_move_item(self, item_id: str, previous_id: str | None) -> None:
        """Move an item to just after previous_id (or to the top)."""
        item = self.get_item(item_id)
        self.items.remove(item)
        if previous_id is None:
            self.items.insert(0, item)
        else:
            previous = self.get_item(previous_id)
            self.items.insert(self.items.index(previous) + 1, item)
        self._changed()

    @callback
    def async_clear_done(self, shop_id: str | None = None) -> None:
        self.data["items"] = [
            i
            for i in self.items
            if not (i["done"] and (shop_id is None or i.get("shop_id") in (None, shop_id)))
        ]
        self._changed()

    @callback
    def async_complete_by_name(self, name: str) -> dict[str, Any]:
        key = normalise(name)
        for item in self.items:
            if not item["done"] and normalise(item["name"]) == key:
                return self.async_update_item(item["id"], done=True)
        raise TrolleyError(f"No open item called {name}")

    def suggest(self, query: str) -> list[dict[str, str]]:
        """Autocomplete: past items first, then the dictionary."""
        q = normalise(query)
        if not q:
            return []
        results: list[dict[str, str]] = []
        seen: set[str] = set()
        open_keys = {normalise(i["name"]) for i in self.items if not i["done"]}
        for item in reversed(self.items):
            key = normalise(item["name"])
            if key in seen or key in open_keys or q not in key:
                continue
            seen.add(key)
            results.append({"name": item["name"], "section_id": item["section_id"]})
        ranked = sorted(
            (p for p in self.categoriser.product_names if q in p and p not in seen and p not in open_keys),
            key=lambda p: (not p.startswith(q), len(p)),
        )
        for product in ranked:
            if len(results) >= SUGGEST_LIMIT:
                break
            seen.add(product)
            results.append(
                {
                    "name": product[:1].upper() + product[1:],
                    "section_id": self.categoriser.categorise(
                        product, self.data["learned"], self.section_ids
                    ),
                }
            )
        return results[:SUGGEST_LIMIT]

    # ------------------------------------------------------------------ shops

    def _default_order(self) -> list[str]:
        return [s["id"] for s in self.sections]

    def _complete_order(self, order: list[str]) -> list[str]:
        """Keep known ids in the given order and append any missing sections."""
        valid = self.section_ids
        result = [s for s in dict.fromkeys(order) if s in valid]
        missing = [s for s in self._default_order() if s not in result]
        if OTHER_SECTION in result:
            result.remove(OTHER_SECTION)
            missing = [m for m in missing if m != OTHER_SECTION] + [OTHER_SECTION]
        return result + missing

    @callback
    def async_add_shop(
        self,
        *,
        preset_id: str | None = None,
        name: str | None = None,
        icon: str | None = None,
        color: str | None = None,
    ) -> dict[str, Any]:
        preset: dict[str, Any] = {}
        if preset_id:
            preset = next((p for p in self.preset_shops if p["id"] == preset_id), {})
            if not preset:
                raise TrolleyError(f"Unknown shop preset: {preset_id}")
        shop_name = (name or preset.get("name") or "").strip()
        if not shop_name:
            raise TrolleyError("Shop name is empty")
        base = preset_id or slugify(shop_name) or "shop"
        shop_id, n = base, 2
        existing = {s["id"] for s in self.shops}
        while shop_id in existing:
            shop_id, n = f"{base}_{n}", n + 1
        shop = {
            "id": shop_id,
            "name": shop_name,
            "preset_id": preset_id,
            "icon": icon or preset.get("icon") or "mdi:cart",
            "color": _check_colour(color) or preset.get("color") or "#757575",
            "section_order": self._complete_order(preset.get("section_order") or self._default_order()),
        }
        self.shops.append(shop)
        self._changed()
        return shop

    @callback
    def async_update_shop(self, shop_id: str, **changes: Any) -> dict[str, Any]:
        shop = self.get_shop(shop_id)
        changes = {k: v for k, v in changes.items() if k in SHOP_FIELDS and v is not None}
        if "name" in changes:
            changes["name"] = str(changes["name"]).strip()
            if not changes["name"]:
                raise TrolleyError("Shop name is empty")
        if "color" in changes:
            _check_colour(changes["color"])
        if "section_order" in changes:
            changes["section_order"] = self._complete_order(list(changes["section_order"]))
        shop.update(changes)
        self._changed()
        return shop

    @callback
    def async_remove_shop(self, shop_id: str) -> None:
        shop = self.get_shop(shop_id)
        self.shops.remove(shop)
        for item in self.items:
            if item.get("shop_id") == shop_id:
                item["shop_id"] = None
        for card in self.data["loyalty_cards"]:
            if card.get("shop_id") == shop_id:
                card["shop_id"] = None
        self._changed()

    @callback
    def async_reorder_shops(self, shop_ids: list[str]) -> None:
        by_id = {s["id"]: s for s in self.shops}
        ordered = [by_id[i] for i in dict.fromkeys(shop_ids) if i in by_id]
        ordered += [s for s in self.shops if s not in ordered]
        self.data["shops"] = ordered
        self._changed()

    # --------------------------------------------------------------- sections

    @callback
    def async_add_section(self, name: str, icon: str | None = None) -> dict[str, Any]:
        name = name.strip()
        if not name:
            raise TrolleyError("Section name is empty")
        base = slugify(name) or "section"
        section_id, n = base, 2
        while section_id in self.section_ids:
            section_id, n = f"{base}_{n}", n + 1
        section = {"id": section_id, "name": name, "icon": icon or "mdi:tag"}
        other_index = next(
            (i for i, s in enumerate(self.sections) if s["id"] == OTHER_SECTION),
            len(self.sections),
        )
        self.sections.insert(other_index, section)
        for shop in self.shops:
            shop["section_order"] = self._complete_order(shop["section_order"])
        self._changed()
        return section

    @callback
    def async_update_section(self, section_id: str, **changes: Any) -> dict[str, Any]:
        section = self._find("sections", section_id, "section")
        changes = {k: v for k, v in changes.items() if k in SECTION_FIELDS and v is not None}
        if "name" in changes:
            changes["name"] = str(changes["name"]).strip()
            if not changes["name"]:
                raise TrolleyError("Section name is empty")
        section.update(changes)
        self._changed()
        return section

    @callback
    def async_remove_section(self, section_id: str) -> None:
        if section_id == OTHER_SECTION:
            raise TrolleyError("The Other section can't be removed")
        section = self._find("sections", section_id, "section")
        self.sections.remove(section)
        for item in self.items:
            if item["section_id"] == section_id:
                item["section_id"] = OTHER_SECTION
        self.data["learned"] = {k: v for k, v in self.data["learned"].items() if v != section_id}
        for shop in self.shops:
            shop["section_order"] = [s for s in shop["section_order"] if s != section_id]
        self._changed()

    # ---------------------------------------------------------- loyalty cards

    @callback
    def async_add_loyalty(
        self,
        *,
        name: str,
        number: str,
        format: str,
        shop_id: str | None = None,
        owner_only: bool = False,
        user_id: str | None = None,
    ) -> dict[str, Any]:
        card = {"id": _new_id(), "owner": None}
        self._apply_loyalty(
            card,
            {"name": name, "number": number, "format": format, "shop_id": shop_id, "owner_only": owner_only},
            user_id,
        )
        self.data["loyalty_cards"].append(card)
        self._changed()
        return card

    @callback
    def async_update_loyalty(self, card_id: str, user_id: str | None, **changes: Any) -> dict[str, Any]:
        card = self._loyalty_for_user(card_id, user_id)
        self._apply_loyalty(card, {k: v for k, v in changes.items() if k in LOYALTY_FIELDS}, user_id)
        self._changed()
        return card

    @callback
    def async_remove_loyalty(self, card_id: str, user_id: str | None) -> None:
        self.data["loyalty_cards"].remove(self._loyalty_for_user(card_id, user_id))
        self._changed()

    def _loyalty_for_user(self, card_id: str, user_id: str | None) -> dict[str, Any]:
        card = self._find("loyalty_cards", card_id, "loyalty card")
        if card.get("owner") not in (None, user_id):
            raise TrolleyError(f"Unknown loyalty card: {card_id}")
        return card

    def _apply_loyalty(self, card: dict[str, Any], changes: dict[str, Any], user_id: str | None) -> None:
        if "name" in changes:
            card["name"] = str(changes["name"]).strip()
            if not card["name"]:
                raise TrolleyError("Card name is empty")
        if "number" in changes:
            card["number"] = str(changes["number"]).strip()
            if not card["number"]:
                raise TrolleyError("Card number is empty")
        if "format" in changes:
            if changes["format"] not in LOYALTY_FORMATS:
                raise TrolleyError(f"Unsupported barcode format: {changes['format']}")
            card["format"] = changes["format"]
        if "shop_id" in changes:
            if changes["shop_id"] is not None:
                self.get_shop(changes["shop_id"])
            card["shop_id"] = changes["shop_id"]
        if "owner_only" in changes:
            card["owner"] = user_id if changes["owner_only"] else None
