"""End-to-end tests: setup, to-do entity, sensors, services and websocket API."""

from __future__ import annotations

from homeassistant.components.todo import DOMAIN as TODO_DOMAIN
from homeassistant.core import HomeAssistant

from custom_components.trolley.const import DOMAIN


async def test_setup_creates_entities(hass: HomeAssistant, setup_trolley) -> None:
    assert hass.states.get("todo.trolley") is not None
    state = hass.states.get("sensor.trolley_open_items")
    assert state is not None
    assert state.state == "0"
    store = setup_trolley
    assert any(s["id"] == "other" for s in store.sections)


async def test_todo_add_is_categorised(hass: HomeAssistant, setup_trolley, hass_admin_user) -> None:
    store = setup_trolley
    await hass.services.async_call(
        TODO_DOMAIN, "add_item", {"item": "Semi-skimmed milk"}, target={"entity_id": "todo.trolley"}, blocking=True
    )
    await hass.async_block_till_done()
    assert len(store.items) == 1
    item = store.items[0]
    assert item["name"] == "Semi-skimmed milk"
    assert item["section_id"] == ("dairy_eggs" if "dairy_eggs" in store.section_ids else "other")
    assert hass.states.get("todo.trolley").state == "1"
    assert hass.states.get("sensor.trolley_open_items").state == "1"

    await hass.services.async_call(
        TODO_DOMAIN,
        "update_item",
        {"item": "Semi-skimmed milk", "status": "completed"},
        target={"entity_id": "todo.trolley"},
        blocking=True,
    )
    assert store.items[0]["done"] is True
    assert hass.states.get("sensor.trolley_open_items").state == "0"


async def test_adding_duplicate_reopens(hass: HomeAssistant, setup_trolley) -> None:
    store = setup_trolley
    item = await store.async_add_item("Bread")
    store.async_update_item(item["id"], done=True)
    again = await store.async_add_item("bread")
    assert again["id"] == item["id"]
    assert again["done"] is False
    assert len(store.items) == 1


async def test_service_add_item(hass: HomeAssistant, setup_trolley) -> None:
    store = setup_trolley
    store.async_add_shop(name="Lidl")
    result = await hass.services.async_call(
        DOMAIN,
        "add_item",
        {"name": "Bananas", "quantity": "6", "shop": "lidl"},
        blocking=True,
        return_response=True,
    )
    assert result["item"]["shop_id"] == "lidl"
    await hass.async_block_till_done()
    assert hass.states.get("sensor.trolley_lidl").state == "1"

    await hass.services.async_call(DOMAIN, "complete_item", {"name": "bananas"}, blocking=True)
    await hass.services.async_call(DOMAIN, "clear_done", {}, blocking=True)
    assert store.items == []


async def test_shop_sensor_follows_shops(hass: HomeAssistant, setup_trolley) -> None:
    store = setup_trolley
    shop = store.async_add_shop(name="Co-op")
    await hass.async_block_till_done()
    assert hass.states.get("sensor.trolley_co_op") is not None
    store.async_remove_shop(shop["id"])
    await hass.async_block_till_done()
    assert hass.states.get("sensor.trolley_co_op") is None


async def test_learning(hass: HomeAssistant, setup_trolley) -> None:
    store = setup_trolley
    item = await store.async_add_item("Quorn pieces")
    target = next(s["id"] for s in store.sections if s["id"] != item["section_id"])
    store.async_update_item(item["id"], section_id=target)
    store.async_remove_item(item["id"])
    again = await store.async_add_item("quorn pieces")
    assert again["section_id"] == target


async def test_websocket_flow(hass: HomeAssistant, setup_trolley, hass_ws_client) -> None:
    client = await hass_ws_client(hass)

    await client.send_json_auto_id({"type": "trolley/subscribe"})
    msg = await client.receive_json()
    assert msg["success"]
    event = await client.receive_json()
    assert event["type"] == "event"
    assert event["event"]["state"]["items"] == []

    await client.send_json_auto_id({"type": "trolley/item/add", "name": "Crumpets"})
    pushed = await client.receive_json()
    assert pushed["type"] == "event"
    result = await client.receive_json()
    assert result["success"]
    item = result["result"]
    assert item["name"] == "Crumpets"
    assert item["added_by"] is not None

    await client.send_json_auto_id({"type": "trolley/item/update", "item_id": item["id"], "done": True})
    await client.receive_json()
    result = await client.receive_json()
    assert result["result"]["done"] is True

    await client.send_json_auto_id({"type": "trolley/item/remove", "item_id": "nope"})
    result = await client.receive_json()
    assert not result["success"]
    assert result["error"]["code"] == "invalid"

    await client.send_json_auto_id({"type": "trolley/suggest", "query": "crum"})
    result = await client.receive_json()
    assert result["success"]
    assert isinstance(result["result"], list)


async def test_websocket_loyalty_privacy(hass: HomeAssistant, setup_trolley, hass_ws_client) -> None:
    store = setup_trolley
    store.async_add_loyalty(name="Someone else's", number="123", format="qr", owner_only=True, user_id="other-user")
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {"type": "trolley/loyalty/add", "name": "Co-op", "number": "6330000000001", "format": "ean13"}
    )
    result = await client.receive_json()
    assert result["success"]

    await client.send_json_auto_id({"type": "trolley/subscribe"})
    await client.receive_json()
    event = await client.receive_json()
    names = [c["name"] for c in event["event"]["state"]["loyalty_cards"]]
    assert names == ["Co-op"]

    await client.send_json_auto_id(
        {"type": "trolley/loyalty/add", "name": "Bad", "number": "1", "format": "pdf417"}
    )
    result = await client.receive_json()
    assert not result["success"]


async def test_sections_and_shop_order(hass: HomeAssistant, setup_trolley) -> None:
    store = setup_trolley
    shop = store.async_add_shop(name="Corner shop")
    assert shop["section_order"][-1] == "other"
    section = store.async_add_section("Seasonal")
    assert section["id"] in shop["section_order"]
    assert shop["section_order"][-1] == "other"
    item = await store.async_add_item("Mince pies", section_id=section["id"])
    store.async_remove_section(section["id"])
    assert store.get_item(item["id"])["section_id"] == "other"
    assert section["id"] not in shop["section_order"]
