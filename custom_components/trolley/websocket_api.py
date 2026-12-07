"""Websocket commands used by the Trolley card."""

from __future__ import annotations

from collections.abc import Awaitable, Callable
import functools
from typing import Any

from homeassistant.components import websocket_api
from homeassistant.components.websocket_api import ActiveConnection
from homeassistant.core import HomeAssistant, callback
import voluptuous as vol

from .categoriser import load_json
from .const import DOMAIN, LOYALTY_FORMATS
from .store import TrolleyError, TrolleyStore

Handler = Callable[[HomeAssistant, ActiveConnection, dict[str, Any], TrolleyStore], Awaitable[Any] | Any]

OPT_STR = vol.Any(None, str)
COLOUR = vol.Match(r"^#[0-9a-fA-F]{6}$")


def _command(schema: dict[Any, Any]) -> Callable[[Handler], Any]:
    """Wrap a handler: look up the store, map TrolleyError to a websocket error."""

    def decorator(func: Handler) -> Any:
        @websocket_api.websocket_command(schema)
        @websocket_api.async_response
        @functools.wraps(func)
        async def wrapper(hass: HomeAssistant, connection: ActiveConnection, msg: dict[str, Any]) -> None:
            store: TrolleyStore | None = hass.data.get(DOMAIN)
            if store is None:
                connection.send_error(msg["id"], "not_loaded", "Trolley is not set up")
                return
            try:
                result = func(hass, connection, msg, store)
                if isinstance(result, Awaitable):
                    result = await result
            except TrolleyError as err:
                connection.send_error(msg["id"], "invalid", str(err))
                return
            if result is not _NO_RESULT:
                connection.send_result(msg["id"], {} if result is None else result)

        return wrapper

    return decorator


_NO_RESULT = object()


def _fields(msg: dict[str, Any], *keys: str) -> dict[str, Any]:
    return {k: msg[k] for k in keys if k in msg}


@_command({vol.Required("type"): "trolley/subscribe"})
def ws_subscribe(hass, connection: ActiveConnection, msg, store: TrolleyStore):
    user_id = connection.user.id

    @callback
    def forward() -> None:
        connection.send_message(
            websocket_api.event_message(msg["id"], {"state": store.state_for(user_id)})
        )

    connection.subscriptions[msg["id"]] = store.async_add_listener(forward)
    connection.send_result(msg["id"])
    forward()
    return _NO_RESULT


@_command(
    {
        vol.Required("type"): "trolley/item/add",
        vol.Required("name"): str,
        vol.Optional("quantity", default=""): str,
        vol.Optional("note", default=""): str,
        vol.Optional("shop_id"): OPT_STR,
        vol.Optional("section_id"): OPT_STR,
    }
)
async def ws_item_add(hass, connection, msg, store: TrolleyStore):
    return await store.async_add_item(
        msg["name"],
        quantity=msg["quantity"],
        note=msg["note"],
        shop_id=msg.get("shop_id"),
        section_id=msg.get("section_id"),
        user_id=connection.user.id,
    )


@_command(
    {
        vol.Required("type"): "trolley/item/update",
        vol.Required("item_id"): str,
        vol.Optional("name"): str,
        vol.Optional("quantity"): OPT_STR,
        vol.Optional("note"): OPT_STR,
        vol.Optional("shop_id"): OPT_STR,
        vol.Optional("section_id"): OPT_STR,
        vol.Optional("done"): bool,
    }
)
def ws_item_update(hass, connection, msg, store: TrolleyStore):
    return store.async_update_item(
        msg["item_id"], **_fields(msg, "name", "quantity", "note", "shop_id", "section_id", "done")
    )


@_command({vol.Required("type"): "trolley/item/remove", vol.Required("item_id"): str})
def ws_item_remove(hass, connection, msg, store: TrolleyStore):
    store.async_remove_item(msg["item_id"])


@_command({vol.Required("type"): "trolley/items/clear_done", vol.Optional("shop_id"): OPT_STR})
def ws_clear_done(hass, connection, msg, store: TrolleyStore):
    store.async_clear_done(msg.get("shop_id"))


@_command({vol.Required("type"): "trolley/suggest", vol.Required("query"): str})
def ws_suggest(hass, connection, msg, store: TrolleyStore):
    return store.suggest(msg["query"])


@_command(
    {
        vol.Required("type"): "trolley/shop/add",
        vol.Optional("preset_id"): OPT_STR,
        vol.Optional("name"): OPT_STR,
        vol.Optional("icon"): OPT_STR,
        vol.Optional("color"): vol.Any(None, COLOUR),
    }
)
def ws_shop_add(hass, connection, msg, store: TrolleyStore):
    return store.async_add_shop(**_fields(msg, "preset_id", "name", "icon", "color"))


@_command(
    {
        vol.Required("type"): "trolley/shop/update",
        vol.Required("shop_id"): str,
        vol.Optional("name"): str,
        vol.Optional("icon"): str,
        vol.Optional("color"): COLOUR,
        vol.Optional("section_order"): [str],
    }
)
def ws_shop_update(hass, connection, msg, store: TrolleyStore):
    return store.async_update_shop(msg["shop_id"], **_fields(msg, "name", "icon", "color", "section_order"))


@_command({vol.Required("type"): "trolley/shop/remove", vol.Required("shop_id"): str})
def ws_shop_remove(hass, connection, msg, store: TrolleyStore):
    store.async_remove_shop(msg["shop_id"])


@_command({vol.Required("type"): "trolley/shop/reorder", vol.Required("shop_ids"): [str]})
def ws_shop_reorder(hass, connection, msg, store: TrolleyStore):
    store.async_reorder_shops(msg["shop_ids"])


@_command(
    {vol.Required("type"): "trolley/section/add", vol.Required("name"): str, vol.Optional("icon"): OPT_STR}
)
def ws_section_add(hass, connection, msg, store: TrolleyStore):
    return store.async_add_section(msg["name"], msg.get("icon"))


@_command(
    {
        vol.Required("type"): "trolley/section/update",
        vol.Required("section_id"): str,
        vol.Optional("name"): str,
        vol.Optional("icon"): str,
    }
)
def ws_section_update(hass, connection, msg, store: TrolleyStore):
    return store.async_update_section(msg["section_id"], **_fields(msg, "name", "icon"))


@_command({vol.Required("type"): "trolley/section/remove", vol.Required("section_id"): str})
def ws_section_remove(hass, connection, msg, store: TrolleyStore):
    store.async_remove_section(msg["section_id"])


@_command(
    {
        vol.Required("type"): "trolley/loyalty/add",
        vol.Required("name"): str,
        vol.Required("number"): str,
        vol.Required("format"): vol.In(LOYALTY_FORMATS),
        vol.Optional("shop_id"): OPT_STR,
        vol.Optional("owner_only", default=False): bool,
    }
)
def ws_loyalty_add(hass, connection, msg, store: TrolleyStore):
    return store.async_add_loyalty(
        name=msg["name"],
        number=msg["number"],
        format=msg["format"],
        shop_id=msg.get("shop_id"),
        owner_only=msg["owner_only"],
        user_id=connection.user.id,
    )


@_command(
    {
        vol.Required("type"): "trolley/loyalty/update",
        vol.Required("card_id"): str,
        vol.Optional("name"): str,
        vol.Optional("number"): str,
        vol.Optional("format"): vol.In(LOYALTY_FORMATS),
        vol.Optional("shop_id"): OPT_STR,
        vol.Optional("owner_only"): bool,
    }
)
def ws_loyalty_update(hass, connection, msg, store: TrolleyStore):
    return store.async_update_loyalty(
        msg["card_id"], connection.user.id, **_fields(msg, "name", "number", "format", "shop_id", "owner_only")
    )


@_command({vol.Required("type"): "trolley/loyalty/remove", vol.Required("card_id"): str})
def ws_loyalty_remove(hass, connection, msg, store: TrolleyStore):
    store.async_remove_loyalty(msg["card_id"], connection.user.id)


@_command({vol.Required("type"): "trolley/presets"})
async def ws_presets(hass, connection, msg, store: TrolleyStore):
    sections = await hass.async_add_executor_job(load_json, "sections.json")
    return {"shops": store.preset_shops, "sections": sections}


@callback
def async_register_websocket_api(hass: HomeAssistant) -> None:
    for command in (
        ws_subscribe,
        ws_item_add,
        ws_item_update,
        ws_item_remove,
        ws_clear_done,
        ws_suggest,
        ws_shop_add,
        ws_shop_update,
        ws_shop_remove,
        ws_shop_reorder,
        ws_section_add,
        ws_section_update,
        ws_section_remove,
        ws_loyalty_add,
        ws_loyalty_update,
        ws_loyalty_remove,
        ws_presets,
    ):
        websocket_api.async_register_command(hass, command)
