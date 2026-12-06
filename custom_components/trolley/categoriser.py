"""Sort shopping-list items into supermarket sections."""

from __future__ import annotations

import json
from pathlib import Path
import re
from typing import Any

from .const import OTHER_SECTION

DATA_DIR = Path(__file__).parent / "data"

_UNIT = r"(?:g|gram|grams|kg|kilo|kilos|ml|cl|l|ltr|litre|litres|liter|liters|pt|pint|pints|pack|packs|pk|x|tin|tins|can|cans|bottle|bottles|jar|jars|bag|bags|box|boxes|loaf|loaves|dozen)"
_QUANTITY_RES = (
    re.compile(rf"\b\d+(?:[.,]\d+)?\s*{_UNIT}\b"),
    re.compile(r"^\s*\d+\s*x?\s+"),
    re.compile(r"\s+x?\s*\d+\s*$"),
    re.compile(r"\b(?:a|an|some|one|two|three|four|five|six|half a|half)\s+(?:dozen|pack|packs|bag|bags|tin|tins|bottle|bottles|jar|jars|loaf|box|of)\b"),
    re.compile(r"\bof\b"),
)
_PUNCT_RE = re.compile(r"[^\w\s&]")
_SPACE_RE = re.compile(r"\s+")


def normalise(name: str) -> str:
    """Lowercase, strip quantities and punctuation, collapse spaces."""
    text = name.lower().replace("’", "'")
    text = text.replace("'s ", "s ").replace("'", "")
    for pattern in _QUANTITY_RES:
        text = pattern.sub(" ", text)
    text = _PUNCT_RE.sub(" ", text)
    return _SPACE_RE.sub(" ", text).strip()


def singular(word: str) -> str:
    """Very small English singulariser, good enough for groceries."""
    if len(word) <= 3 or word.endswith("ss"):
        return word
    if word.endswith("ies") and len(word) > 4:
        return word[:-3] + "y"
    if word.endswith("oes") or word.endswith(("ches", "shes", "sses", "xes")):
        return word[:-2]
    if word.endswith("s") and not word.endswith(("us", "is")):
        return word[:-1]
    return word


def _singular_phrase(text: str) -> str:
    return " ".join(singular(w) for w in text.split(" "))


class Categoriser:
    """Maps item names to section ids using a dictionary and learned overrides."""

    def __init__(self, products: dict[str, str], keywords: dict[str, str]) -> None:
        self._products: dict[str, str] = {}
        for key, section in products.items():
            norm = normalise(key)
            if not norm:
                continue
            self._products.setdefault(norm, section)
            self._products.setdefault(_singular_phrase(norm), section)
        self._keywords: dict[str, str] = {}
        for key, section in keywords.items():
            norm = normalise(key)
            if norm:
                self._keywords.setdefault(norm, section)
                self._keywords.setdefault(singular(norm), section)
        self._max_words = max((k.count(" ") + 1 for k in self._products), default=1)

    @classmethod
    def from_files(cls, data_dir: Path = DATA_DIR) -> Categoriser:
        """Load the bundled dictionary (blocking; run in an executor)."""
        path = data_dir / "products.json"
        if not path.exists():
            return cls({}, {})
        data: dict[str, Any] = json.loads(path.read_text(encoding="utf-8"))
        return cls(data.get("products", {}), data.get("keywords", {}))

    @property
    def product_names(self) -> list[str]:
        """All dictionary product names (normalised)."""
        return list(self._products)

    def categorise(
        self,
        name: str,
        learned: dict[str, str] | None = None,
        valid_sections: set[str] | None = None,
    ) -> str:
        """Return the best section id for an item name."""
        section = self._lookup(name, learned or {})
        if valid_sections is not None and section not in valid_sections:
            return OTHER_SECTION
        return section

    def _lookup(self, name: str, learned: dict[str, str]) -> str:
        norm = normalise(name)
        if not norm:
            return OTHER_SECTION
        sing = _singular_phrase(norm)
        for candidate in (norm, sing):
            if candidate in learned:
                return learned[candidate]
        for candidate in (norm, sing):
            if candidate in self._products:
                return self._products[candidate]

        words = norm.split(" ")
        sing_words = sing.split(" ")
        # The last word is usually the head noun ("strawberry yoghurt" is a
        # yoghurt), so a keyword there beats a product phrase earlier on.
        head_keyword = self._keywords.get(words[-1]) or self._keywords.get(sing_words[-1])
        for size in range(min(len(words), self._max_words), 0, -1):
            # Prefer phrases at the end of the name.
            for start in range(len(words) - size, -1, -1):
                for source in (words, sing_words):
                    phrase = " ".join(source[start : start + size])
                    if phrase in self._products:
                        if head_keyword and start + size < len(words):
                            return head_keyword
                        return self._products[phrase]

        if head_keyword:
            return head_keyword
        for word, sing_word in zip(reversed(words), reversed(sing_words), strict=True):
            for candidate in (word, sing_word):
                if candidate in self._keywords:
                    return self._keywords[candidate]
        return OTHER_SECTION


def learn_key(name: str) -> str:
    """Key under which a user's section correction is remembered."""
    return normalise(name)


def load_json(filename: str, data_dir: Path = DATA_DIR) -> Any:
    """Load a bundled data file (blocking; run in an executor)."""
    path = data_dir / filename
    if not path.exists():
        return []
    return json.loads(path.read_text(encoding="utf-8"))
