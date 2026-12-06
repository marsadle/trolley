"""The Trolley to-do list entity (todo.trolley)."""

from __future__ import annotations

from homeassistant.components.todo import (
    TodoItem,
    TodoItemStatus,
    TodoListEntity,
    TodoListEntityFeature,
)
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import TrolleyConfigEntry
from .entity import TrolleyEntity
from .store import TrolleyError


def _description(item: dict) -> str | None:
    text = " · ".join(p for p in (item.get("quantity"), item.get("note")) if p)
    return text or None


async def async_setup_entry(
    hass: HomeAssistant,
    entry: TrolleyConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    async_add_entities([TrolleyTodoList(entry, entry.runtime_data)])


class TrolleyTodoList(TrolleyEntity, TodoListEntity):
    """All Trolley items as a standard HA to-do list."""

    _attr_name = None
    _attr_icon = "mdi:cart"
    _attr_supported_features = (
        TodoListEntityFeature.CREATE_TODO_ITEM
        | TodoListEntityFeature.UPDATE_TODO_ITEM
        | TodoListEntityFeature.DELETE_TODO_ITEM
        | TodoListEntityFeature.MOVE_TODO_ITEM
        | TodoListEntityFeature.SET_DESCRIPTION_ON_ITEM
    )

    def __init__(self, entry: TrolleyConfigEntry, store) -> None:
        super().__init__(entry, store)
        self._attr_unique_id = f"{entry.entry_id}_list"

    @property
    def todo_items(self) -> list[TodoItem]:
        return [
            TodoItem(
                uid=item["id"],
                summary=item["name"],
                status=TodoItemStatus.COMPLETED if item["done"] else TodoItemStatus.NEEDS_ACTION,
                description=_description(item),
            )
            for item in self._store.items
        ]

    @property
    def _user_id(self) -> str | None:
        return self._context.user_id if self._context else None

    async def async_create_todo_item(self, item: TodoItem) -> None:
        try:
            await self._store.async_add_item(
                item.summary or "",
                note=item.description or "",
                user_id=self._user_id,
                done=item.status == TodoItemStatus.COMPLETED,
            )
        except TrolleyError as err:
            raise ServiceValidationError(str(err)) from err

    async def async_update_todo_item(self, item: TodoItem) -> None:
        try:
            current = self._store.get_item(item.uid or "")
            changes: dict = {}
            if item.summary is not None:
                changes["name"] = item.summary
            if item.status is not None:
                changes["done"] = item.status == TodoItemStatus.COMPLETED
            if item.description != _description(current):
                changes["note"] = item.description or ""
                changes["quantity"] = ""
            self._store.async_update_item(current["id"], **changes)
        except TrolleyError as err:
            raise ServiceValidationError(str(err)) from err

    async def async_delete_todo_items(self, uids: list[str]) -> None:
        self._store.async_remove_items(set(uids))

    async def async_move_todo_item(self, uid: str, previous_uid: str | None = None) -> None:
        try:
            self._store.async_move_item(uid, previous_uid)
        except TrolleyError as err:
            raise ServiceValidationError(str(err)) from err
