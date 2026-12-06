# Trolley design

Trolley is a shared, UK-focused shopping list for Home Assistant. It is a custom integration with the domain `trolley`, and it ships its own Lovelace card.

## Goals
- **Shared list:** one list for the household, and every item records who added it.
- **Automatic sorting:** items are sorted into UK supermarket sections, and each shop can have its own aisle order.
- **Native to-do list:** the list is a regular HA to-do entity (`todo.trolley`), so Assist, automations and the built-in to-do UI work as they are.
- **Loyalty cards:** stored per shop and shown as a scannable barcode at the till.
- **English only and UK-specific:** shop presets for Tesco, Sainsbury's, Asda and the other UK chains.

## Repository layout
```
custom_components/trolley/
  __init__.py          setup, registers websocket API, services, frontend
  manifest.json        domain trolley, config_flow true, iot_class local_push
  const.py
  config_flow.py       single-instance, no fields
  store.py             TrolleyStore: data model, persistence, change listeners
  categoriser.py       name -> section_id
  todo.py              TodoListEntity todo.trolley
  sensor.py            open-item counts
  websocket_api.py     trolley/* commands used by the card
  services.yaml, strings.json, translations/en.json
  data/sections.json   UK section taxonomy
  data/products.json   product dictionary
  data/shops.json      UK shop presets
  frontend/trolley-card.js   built bundle (committed)
frontend/              card source (TypeScript + Lit, esbuild)
tests/                 pytest-homeassistant-custom-component
hacs.json, README.md, LICENSE (MIT)
```

## Data files (contract)

### data/sections.json
This is an ordered array. The array order is the default aisle order. `id`s are stable snake_case and must never change.
```json
[{"id": "fruit_veg", "name": "Fruit & veg", "icon": "mdi:food-apple"}]
```
Required ids, which other data refers to: `fruit_veg`, `bakery`, `meat_fish`, `dairy_eggs`, `chilled`, `frozen`, `food_cupboard`, `breakfast`, `world_foods`, `snacks_sweets`, `drinks`, `alcohol`, `baby`, `health_beauty`, `household`, `pets`, `other`. The data may add more sections, but `other` must stay last.

### data/products.json
```json
{"version": 1,
 "products": {"semi-skimmed milk": "dairy_eggs", "milk": "dairy_eggs"},
 "keywords": {"yoghurt": "dairy_eggs", "frozen": "frozen"}}
```
- **`products`:** lowercase, singular UK product names, including common brands (e.g. "warburtons" goes to `bakery`, "pg tips" to `drinks`).
- **`keywords`:** single tokens used as a fallback when matching tokens.

### data/shops.json
```json
[{"id": "tesco", "name": "Tesco", "icon": "mdi:cart", "color": "#00539f",
  "section_order": ["fruit_veg", "bakery", "..."],
  "loyalty": {"name": "Clubcard", "format": "ean13", "static": true,
              "note": "Scan the barcode on your physical Clubcard or in the Tesco app."}}]
```
- **`section_order`:** lists every section id. Where a shop's layout varies, use its typical order.
- **`loyalty`:** may be `null`. `format` is one of `qr`, `code128`, `ean13`, `ean8`, `upca`, `code39` or `aztec`. `static: false` means the code rotates, so a stored copy won't scan.

## Persistent model (`.storage/trolley.data`, version 1)
```json
{
 "items": [{"id": "uuid4hex", "name": "Milk", "quantity": "2 pints", "note": "",
            "section_id": "dairy_eggs", "shop_id": null, "done": false,
            "added_by": "<user_id or null>", "added_by_name": "Markus",
            "created": "ISO8601", "completed": null}],
 "shops": [{"id": "lidl", "name": "Lidl", "preset_id": "lidl", "icon": "mdi:cart",
            "color": "#0050aa", "section_order": ["..."]}],
 "sections": [{"id": "fruit_veg", "name": "Fruit & veg", "icon": "mdi:food-apple"}],
 "loyalty_cards": [{"id": "uuid", "name": "Co-op Membership", "shop_id": "coop",
                    "number": "633...", "format": "ean13", "owner": null}],
 "learned": {"oat milk": "dairy_eggs"}
}
```
- **`shop_id: null` on an item:** the item can be bought at any shop.
- **`owner: null` on a loyalty card:** the card is shared. Otherwise `owner` is the user_id it belongs to, and only that user sees the card.
- **Seeding:** `sections` is seeded from `data/sections.json` at first setup. Users can rename, add or delete sections; `other` can't be deleted.
- **`learned`:** set whenever a user moves an item to a different section. It wins over the dictionary.

## Categoriser
`categorise(name) -> section_id`:
1. Normalise the name:
   - lowercase it;
   - strip leading or trailing quantities such as `2x`, `2 x`, `500g`, `1kg`, `6 pack`, `2 pints`, `1l` and `250ml`;
   - strip punctuation;
   - collapse whitespace.
2. Look the name up in `learned`.
3. Look it up in `products`.
4. Try the singular form: strip a trailing `es` or `s`, and turn `ies` into `y`.
5. Try the longest product phrase contained in the name, matched on word boundaries.
6. Try a keyword match on any token.
7. Otherwise return `other`.

Unknown section ids, for example after a user deleted a section, fall back to `other`.

## Entities
- **`todo.trolley`:** named "Trolley". It holds all open and done items.
  - Each `TodoItem` has `uid` = id, `summary` = name, `status` and `description` = "quantity · note".
  - It supports create, update, delete, move and set-description.
  - Items created through the to-do platform (Assist, the to-do UI) are sorted automatically, and `added_by` comes from the context user.
- **`sensor.trolley_open_items`:** the count of open items.
  - Attributes: `by_section` {section name: count}, `by_shop` {shop name: count}, and `items` [names], capped at 50.
- **`sensor.trolley_<shop_id>`:** one per shop, counting open items for that shop plus items with `shop_id: null`. These are created and removed dynamically as shops change.

## Websocket API (card contract)
All commands require an authenticated user. Every mutation returns `{}` or the created object, and pushes an update to subscribers.

| type | params | result |
|---|---|---|
| `trolley/subscribe` | – | subscription. The first event, and every event after a change, carries `{"state": State}` |
| `trolley/item/add` | `name`, `quantity?`, `note?`, `shop_id?`, `section_id?` | item |
| `trolley/item/update` | `item_id`, plus any of `name`, `quantity`, `note`, `shop_id`, `section_id`, `done` | item |
| `trolley/item/remove` | `item_id` | {} |
| `trolley/items/clear_done` | `shop_id?` | {} |
| `trolley/suggest` | `query` | `[{"name", "section_id"}]`, up to 8, from history first and then the dictionary |
| `trolley/shop/add` | `preset_id?`, `name?`, `icon?`, `color?` | shop. If `preset_id` is given, the preset's values are copied |
| `trolley/shop/update` | `shop_id`, plus any of `name`, `icon`, `color`, `section_order` | shop |
| `trolley/shop/remove` | `shop_id` | {}. Its items become `shop_id: null` |
| `trolley/shop/reorder` | `shop_ids` | {} |
| `trolley/section/add` | `name`, `icon?` | section, appended before `other` in every shop |
| `trolley/section/update` | `section_id`, `name?`, `icon?` | section |
| `trolley/section/remove` | `section_id` | {}. Its items move to `other` |
| `trolley/loyalty/add` | `name`, `number`, `format`, `shop_id?`, `owner_only?` (bool) | card |
| `trolley/loyalty/update` | `card_id`, plus fields | card |
| `trolley/loyalty/remove` | `card_id` | {} |
| `trolley/presets` | – | `{"shops": [...shops.json], "sections": [...sections.json]}` |

`State` as sent to a user:
```json
{"items": [...], "shops": [...], "sections": [...],
 "loyalty_cards": [cards where owner is null or owner == this user],
 "user_id": "..."}
```

## Services
- **`trolley.add_item`:** `name`, `quantity?`, `note?`, `shop?` (shop name or id). Supports a response.
- **`trolley.complete_item`:** `name`. Matches the first open item, case-insensitively.
- **`trolley.clear_done`**

## Frontend: `custom:trolley-card`
- **Delivery:** the integration serves `frontend/trolley-card.js` at `/trolley_static/trolley-card.js` and registers it with `frontend.add_extra_js_url`, so no manual resource step is needed.
- **Config:** `{type: custom:trolley-card, shop?: "<shop_id>" | "all", compact?: false}`.
- **Look:** follows the HA theme variables, with rounded "bubble" styling that matches Bubble Card. It is built mobile-first.
- **Add bar:** a text input with autocomplete from `trolley/suggest`. Enter adds the item. An optional "@shop" chip picks a shop.
- **Shop tabs:** All, then each shop, in its colour. A tab shows that shop's items plus the "any shop" items.
- **Item list:** open items grouped under section headers, in the selected shop's `section_order` (the default order on "All"). Tap the circle to check an item off. Tap the row to edit name, quantity, note, shop and section; changing the section teaches the categoriser. Swipe left to delete. "Added by" shows as initials.
- **Done items:** in a collapsed "In the trolley (n)" group, with a "Clear" button.
- **Shop mode:** a button on a shop tab switches to larger rows and hides editing. The shop's loyalty card shows at the top as a big button; tapping it opens a full-screen white overlay with the barcode, rendered with JsBarcode for 1D formats and qrcode-generator for QR. Aztec cards show the number only.
- **Settings sheet (cog):**
  - **Shops:** add from presets (UK list) or a custom shop; rename, recolour, reorder and remove shops. Each shop has a section order you can drag.
  - **Sections:** rename, add or remove sections.
  - **Loyalty cards:** name, number, format, shop, and "only me". Add a card by scanning with the camera when `BarcodeDetector` is available, or by typing the number.
- **No PIN.** HA user permissions are enough.
