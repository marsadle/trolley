"""Categoriser unit tests (no Home Assistant needed)."""

from __future__ import annotations

import pytest

from custom_components.trolley.categoriser import Categoriser, normalise, singular

PRODUCTS = {
    "milk": "dairy_eggs",
    "semi-skimmed milk": "dairy_eggs",
    "frozen peas": "frozen",
    "peas": "fruit_veg",
    "tomato": "fruit_veg",
    "tinned tomatoes": "food_cupboard",
    "crisps": "snacks_sweets",
    "sainsbury's houmous": "chilled",
    "strawberry": "fruit_veg",
    "potato": "fruit_veg",
    "pg tips": "drinks",
}
KEYWORDS = {"yoghurt": "dairy_eggs", "frozen": "frozen", "shampoo": "health_beauty"}


@pytest.fixture
def cat() -> Categoriser:
    return Categoriser(PRODUCTS, KEYWORDS)


@pytest.mark.parametrize(
    ("raw", "expected"),
    [
        ("Milk", "milk"),
        ("2x Milk", "milk"),
        ("Milk x2", "milk"),
        ("500g mince", "mince"),
        ("2 pints semi-skimmed milk", "semi skimmed milk"),
        ("  Bag of   Rice ", "bag rice"),
        ("Sainsbury’s Houmous", "sainsburys houmous"),
    ],
)
def test_normalise(raw: str, expected: str) -> None:
    assert normalise(raw) == expected


@pytest.mark.parametrize(
    ("word", "expected"),
    [("strawberries", "strawberry"), ("potatoes", "potato"), ("eggs", "egg"), ("glass", "glass"), ("hummus", "hummus")],
)
def test_singular(word: str, expected: str) -> None:
    assert singular(word) == expected


@pytest.mark.parametrize(
    ("name", "section"),
    [
        ("Milk", "dairy_eggs"),
        ("4 pints semi-skimmed milk", "dairy_eggs"),
        ("Frozen peas", "frozen"),
        ("peas", "fruit_veg"),
        ("Tomatoes", "fruit_veg"),
        ("Tinned tomatoes", "food_cupboard"),
        ("Strawberries", "fruit_veg"),
        ("Organic potatoes", "fruit_veg"),
        ("Strawberry yoghurt", "dairy_eggs"),
        ("Frozen chips", "frozen"),
        ("PG Tips", "drinks"),
        ("Head & Shoulders shampoo", "health_beauty"),
        ("Something unknown", "other"),
        ("", "other"),
    ],
)
def test_categorise(cat: Categoriser, name: str, section: str) -> None:
    assert cat.categorise(name) == section


def test_learned_wins(cat: Categoriser) -> None:
    assert cat.categorise("Milk", learned={"milk": "drinks"}) == "drinks"


def test_invalid_section_falls_back(cat: Categoriser) -> None:
    assert cat.categorise("Milk", valid_sections={"other", "bakery"}) == "other"
