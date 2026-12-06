"""Trolley: a shared, UK-focused shopping list for Home Assistant."""

from __future__ import annotations

from pathlib import Path
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import (
    HomeAssistant,
    ServiceCall,
    ServiceResponse,
    SupportsResponse,
)
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType
from homeassistant.loader import async_get_integration
import voluptuous as vol

from .categoriser import Categoriser, load_json
from .const import CARD_FILENAME, DOMAIN, STATIC_URL
from .store import TrolleyError, TrolleyStore
from .websocket_api import async_register_websocket_api

PLATFORMS = [Platform.SENSOR, Platform.TODO]
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

type TrolleyConfigEntry = ConfigEntry[TrolleyStore]

ADD_ITEM_SCHEMA = vol.Schema(
    {
        vol.Required("name"): cv.string,
        vol.Optional("quantity", default=""): cv.string,
        vol.Optional("note", default=""): cv.string,
        vol.Optional("shop"): cv.string,
    }
)
COMPLETE_ITEM_SCHEMA = vol.Schema({vol.Required("name"): cv.string})
CLEAR_DONE_SCHEMA = vol.Schema({vol.Optional("shop"): cv.string})


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Register the card, websocket API and services once."""
    async_register_websocket_api(hass)
    await _async_register_frontend(hass)

    def _store() -> TrolleyStore:
        store: TrolleyStore | None = hass.data.get(DOMAIN)
        if store is None:
            raise ServiceValidationError("Trolley is not set up")
        return store

    async def add_item(call: ServiceCall) -> ServiceResponse:
        store = _store()
        try:
            item = await store.async_add_item(
                call.data["name"],
                quantity=call.data["quantity"],
                note=call.data["note"],
                shop_id=store.resolve_shop(call.data.get("shop")),
                user_id=call.context.user_id,
            )
        except TrolleyError as err:
            raise ServiceValidationError(str(err)) from err
        return {"item": dict(item)}

    async def complete_item(call: ServiceCall) -> None:
        try:
            _store().async_complete_by_name(call.data["name"])
        except TrolleyError as err:
            raise ServiceValidationError(str(err)) from err

    async def clear_done(call: ServiceCall) -> None:
        store = _store()
        try:
            store.async_clear_done(store.resolve_shop(call.data.get("shop")))
        except TrolleyError as err:
            raise ServiceValidationError(str(err)) from err

    hass.services.async_register(
        DOMAIN, "add_item", add_item, ADD_ITEM_SCHEMA, supports_response=SupportsResponse.OPTIONAL
    )
    hass.services.async_register(DOMAIN, "complete_item", complete_item, COMPLETE_ITEM_SCHEMA)
    hass.services.async_register(DOMAIN, "clear_done", clear_done, CLEAR_DONE_SCHEMA)
    return True


async def _async_register_frontend(hass: HomeAssistant) -> None:
    """Serve the bundled card and load it on every dashboard."""
    if hass.http is None:
        return
    from homeassistant.components.http import StaticPathConfig

    frontend_dir = Path(__file__).parent / "frontend"
    await hass.http.async_register_static_paths(
        [StaticPathConfig(STATIC_URL, str(frontend_dir), cache_headers=False)]
    )
    if "frontend" not in hass.config.components:
        return
    from homeassistant.components.frontend import add_extra_js_url

    integration = await async_get_integration(hass, DOMAIN)
    add_extra_js_url(hass, f"{STATIC_URL}/{CARD_FILENAME}?v={integration.version}")


async def async_setup_entry(hass: HomeAssistant, entry: TrolleyConfigEntry) -> bool:
    """Load the list and set up entities."""

    def _load_data() -> tuple[Categoriser, list[dict[str, Any]], list[dict[str, Any]]]:
        return Categoriser.from_files(), load_json("sections.json"), load_json("shops.json")

    categoriser, sections, shops = await hass.async_add_executor_job(_load_data)
    store = TrolleyStore(hass, categoriser, sections, shops)
    await store.async_load()
    entry.runtime_data = store
    hass.data[DOMAIN] = store
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: TrolleyConfigEntry) -> bool:
    """Unload entities."""
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded:
        hass.data.pop(DOMAIN, None)
    return unloaded
