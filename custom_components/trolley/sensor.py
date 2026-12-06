"""Open-item count sensors for Trolley."""

from __future__ import annotations

from typing import Any

from homeassistant.components.sensor import SensorEntity, SensorStateClass
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import TrolleyConfigEntry
from .const import DOMAIN, SENSOR_ITEM_LIMIT
from .entity import TrolleyEntity
from .store import TrolleyStore


async def async_setup_entry(
    hass: HomeAssistant,
    entry: TrolleyConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    store = entry.runtime_data
    known: dict[str, ShopItemsSensor] = {}

    @callback
    def sync_shops() -> None:
        current = {s["id"] for s in store.shops}
        new = [ShopItemsSensor(entry, store, shop_id) for shop_id in current - known.keys()]
        for sensor in new:
            known[sensor.shop_id] = sensor
        if new:
            async_add_entities(new)
        registry = er.async_get(hass)
        for shop_id in list(known.keys() - current):
            sensor = known.pop(shop_id)
            if sensor.entity_id and registry.async_get(sensor.entity_id):
                registry.async_remove(sensor.entity_id)

    async_add_entities([OpenItemsSensor(entry, store)])
    sync_shops()
    entry.async_on_unload(store.async_add_listener(sync_shops))


class OpenItemsSensor(TrolleyEntity, SensorEntity):
    """How many items are still to buy."""

    _attr_translation_key = "open_items"
    _attr_icon = "mdi:cart-outline"
    _attr_native_unit_of_measurement = "items"
    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, entry: TrolleyConfigEntry, store: TrolleyStore) -> None:
        super().__init__(entry, store)
        self._attr_unique_id = f"{entry.entry_id}_open_items"

    @property
    def native_value(self) -> int:
        return len(self._store.open_items())

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        open_items = self._store.open_items()
        sections = {s["id"]: s["name"] for s in self._store.sections}
        by_section: dict[str, int] = {}
        for item in open_items:
            name = sections.get(item["section_id"], "Other")
            by_section[name] = by_section.get(name, 0) + 1
        return {
            "by_section": by_section,
            "by_shop": {
                shop["name"]: len(self._store.open_items(shop["id"])) for shop in self._store.shops
            },
            "items": [i["name"] for i in open_items[:SENSOR_ITEM_LIMIT]],
        }


class ShopItemsSensor(TrolleyEntity, SensorEntity):
    """Items to buy at one shop, including 'any shop' items."""

    _attr_icon = "mdi:storefront-outline"
    _attr_native_unit_of_measurement = "items"
    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, entry: TrolleyConfigEntry, store: TrolleyStore, shop_id: str) -> None:
        super().__init__(entry, store)
        self.shop_id = shop_id
        self._attr_unique_id = f"{entry.entry_id}_shop_{shop_id}"
        self.entity_id = f"sensor.{DOMAIN}_{shop_id}"

    @property
    def _shop(self) -> dict[str, Any] | None:
        return next((s for s in self._store.shops if s["id"] == self.shop_id), None)

    @property
    def available(self) -> bool:
        return self._shop is not None

    @property
    def name(self) -> str:
        shop = self._shop
        return shop["name"] if shop else self.shop_id

    @property
    def native_value(self) -> int:
        return len(self._store.open_items(self.shop_id))

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {"items": [i["name"] for i in self._store.open_items(self.shop_id)[:SENSOR_ITEM_LIMIT]]}
