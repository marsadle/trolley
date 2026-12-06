"""Spot checks against the bundled UK dictionary."""

from __future__ import annotations

import pytest

from custom_components.trolley.categoriser import Categoriser


@pytest.fixture(scope="module")
def cat() -> Categoriser:
    return Categoriser.from_files()


@pytest.mark.parametrize(
    ("name", "section"),
    [
        ("Semi-skimmed milk", "dairy_eggs"),
        ("2 pints semi skimmed milk", "dairy_eggs"),
        ("Frozen peas", "frozen"),
        ("Courgettes", "fruit_veg"),
        ("Warburtons bread", "bakery"),
        ("Crumpets", "bakery"),
        ("PG Tips", "drinks"),
        ("Orange squash", "drinks"),
        ("Butternut squash", "fruit_veg"),
        ("Washing-up liquid", "household"),
        ("Kitchen roll", "household"),
        ("Cat litter", "pets"),
        ("Nappies", "baby"),
        ("Paracetamol", "health_beauty"),
        ("Tinned tomatoes", "food_cupboard"),
        ("Mince", "meat_fish"),
        ("Hummus", "chilled"),
        ("Ice cream", "frozen"),
        ("Prosecco", "alcohol"),
        ("Walkers crisps", "snacks_sweets"),
        ("Porridge oats", "breakfast"),
        ("Strawberry yoghurt", "dairy_eggs"),
    ],
)
def test_uk_items(cat: Categoriser, name: str, section: str) -> None:
    assert cat.categorise(name) == section
