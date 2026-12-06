# Trolley

Trolley is a shared shopping list for Home Assistant, built for UK supermarkets.

- **Sorts items into sections.** Type "semi-skimmed milk", "courgettes" or "Warburtons" and each lands in the right aisle. The dictionary covers about 3,900 UK products and brands.
- **One list for the household.** Everyone adds to the same list, and each item shows who added it.
- **Follows your shop's layout.** Presets for Tesco, Sainsbury's, Asda, Morrisons, Aldi, Lidl, Co-op, Waitrose, M&S, Iceland, Ocado, Boots and Superdrug. You can reorder the sections for each shop.
- **Learns your corrections.** Move an item to another section once, and it goes there from then on.
- **Loyalty cards at the till.** Clubcard, Nectar, Co-op and others show as a scannable barcode in shop mode. A card can be shared or private to you.
- **A normal Home Assistant to-do list.** `todo.trolley` works with Assist ("add crumpets to Trolley"), with automations and with the built-in to-do UI.

## Install
1. In Home Assistant, go to **Settings → Marketplace → ⋮ → Add from link** and add this repository as an Integration. Then install **Trolley** and restart Home Assistant.
2. Go to **Settings → Devices & services → Add integration → Trolley**.
3. Add the **Trolley** card to a dashboard (`type: custom:trolley-card`). It loads automatically, so you don't need to add a resource.

## Card options
```yaml
type: custom:trolley-card
shop: all        # or a shop id, e.g. lidl
compact: false
```

## Entities and actions
- **`todo.trolley`:** the list.
- **`sensor.trolley_open_items`:** the number of items still to buy, with a breakdown by section and by shop in its attributes.
- **`sensor.trolley_<shop>`:** items to buy at one shop, plus the "any shop" items.
- **Actions:**
  - `trolley.add_item` (`name`, `quantity`, `note`, `shop`)
  - `trolley.complete_item` (`name`)
  - `trolley.clear_done` (`shop`)

## Development
```bash
uv sync && uv run pytest              # integration tests
python3 scripts/validate_data.py      # UK data checks
cd frontend && npm install && npm run build   # card bundle
npm run dev                           # card playground at http://127.0.0.1:8765
```
`DESIGN.md` describes the data model and the websocket API between the card and the integration.
