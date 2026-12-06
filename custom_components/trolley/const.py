"""Constants for Trolley."""

from __future__ import annotations

DOMAIN = "trolley"

STORAGE_KEY = f"{DOMAIN}.data"
STORAGE_VERSION = 1
SAVE_DELAY = 1

STATIC_URL = "/trolley_static"
CARD_FILENAME = "trolley-card.js"

OTHER_SECTION = "other"

LOYALTY_FORMATS = ("qr", "code128", "ean13", "ean8", "upca", "code39", "aztec")

SUGGEST_LIMIT = 8
SENSOR_ITEM_LIMIT = 50
