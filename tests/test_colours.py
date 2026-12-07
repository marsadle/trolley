"""Shop colours end up in style attributes, so only #rrggbb is accepted."""

from __future__ import annotations

from homeassistant.core import HomeAssistant
import pytest

from custom_components.trolley.store import TrolleyError


async def test_shop_colour_must_be_hex(hass: HomeAssistant, setup_trolley, hass_ws_client) -> None:
    store = setup_trolley
    with pytest.raises(TrolleyError):
        store.async_add_shop(name="Evil", color="red;background:url(x)")
    shop = store.async_add_shop(name="Fine", color="#12ab34")
    assert shop["color"] == "#12ab34"
    with pytest.raises(TrolleyError):
        store.async_update_shop(shop["id"], color="#fff")

    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "trolley/shop/update", "shop_id": shop["id"], "color": "red;}"})
    result = await client.receive_json()
    assert not result["success"]
