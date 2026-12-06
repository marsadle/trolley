// In-memory mock of the Trolley websocket API (DESIGN.md "card contract").
import type { HomeAssistant, Item, LoyaltyCard, Presets, Section, Shop, ShopPreset, State } from "../src/types";

const USER = { id: "user-markus", name: "Markus Sadler" };

const SECTIONS: Section[] = [
  { id: "fruit_veg", name: "Fruit & veg", icon: "mdi:food-apple" },
  { id: "bakery", name: "Bakery", icon: "mdi:baguette" },
  { id: "meat_fish", name: "Meat & fish", icon: "mdi:food-steak" },
  { id: "dairy_eggs", name: "Dairy & eggs", icon: "mdi:egg" },
  { id: "chilled", name: "Chilled", icon: "mdi:fridge-outline" },
  { id: "frozen", name: "Frozen", icon: "mdi:snowflake" },
  { id: "food_cupboard", name: "Food cupboard", icon: "mdi:pasta" },
  { id: "breakfast", name: "Breakfast", icon: "mdi:coffee" },
  { id: "drinks", name: "Drinks", icon: "mdi:cup" },
  { id: "household", name: "Household", icon: "mdi:spray-bottle" },
  { id: "other", name: "Other", icon: "mdi:dots-horizontal" },
];

const ids = SECTIONS.map((s) => s.id);

const PRESET_SHOPS: ShopPreset[] = [
  { id: "tesco", name: "Tesco", icon: "mdi:cart", color: "#00539f", section_order: ids,
    loyalty: { name: "Clubcard", format: "ean13", static: true, note: "Scan the barcode on your physical Clubcard or in the Tesco app." } },
  { id: "sainsburys", name: "Sainsbury's", icon: "mdi:cart", color: "#f06c00", section_order: ids,
    loyalty: { name: "Nectar", format: "code128", static: true } },
  { id: "lidl", name: "Lidl", icon: "mdi:cart", color: "#0050aa",
    section_order: ["fruit_veg", "bakery", "chilled", "dairy_eggs", "meat_fish", "food_cupboard", "breakfast", "drinks", "frozen", "household", "other"],
    loyalty: { name: "Lidl Plus", format: "qr", static: false, note: "Lidl Plus codes rotate in the app." } },
  { id: "aldi", name: "Aldi", icon: "mdi:cart", color: "#00005f", section_order: ids, loyalty: null },
  { id: "coop", name: "Co-op", icon: "mdi:cart", color: "#00b1e7", section_order: ids,
    loyalty: { name: "Co-op Membership", format: "ean13", static: true } },
];

const DICTIONARY: Record<string, string> = {
  milk: "dairy_eggs", "semi-skimmed milk": "dairy_eggs", "oat milk": "dairy_eggs", eggs: "dairy_eggs", butter: "dairy_eggs",
  cheddar: "dairy_eggs", bread: "bakery", "warburtons toastie": "bakery", crumpets: "bakery", bananas: "fruit_veg",
  apples: "fruit_veg", potatoes: "fruit_veg", onions: "fruit_veg", "chicken thighs": "meat_fish", salmon: "meat_fish",
  "fish fingers": "frozen", peas: "frozen", "pg tips": "drinks", "orange juice": "drinks", pasta: "food_cupboard",
  "baked beans": "food_cupboard", weetabix: "breakfast", "washing up liquid": "household", "bin bags": "household",
  hummus: "chilled",
};

let n = 0;
const uid = () => `${Date.now().toString(16)}${(n++).toString(16).padStart(4, "0")}`;
const now = () => new Date().toISOString();

function makeItem(name: string, extra: Partial<Item> = {}): Item {
  return {
    id: uid(), name, quantity: "", note: "", section_id: categorise(name), shop_id: null, done: false,
    added_by: USER.id, added_by_name: USER.name, created: now(), completed: null, ...extra,
  };
}

const learned: Record<string, string> = {};
function categorise(name: string): string {
  const k = name.toLowerCase().trim();
  return learned[k] ?? DICTIONARY[k] ?? DICTIONARY[k.replace(/s$/, "")] ?? "other";
}

const fromPreset = (p: ShopPreset): Shop => ({ id: p.id, name: p.name, preset_id: p.id, icon: p.icon, color: p.color, section_order: [...p.section_order] });

const db: { items: Item[]; shops: Shop[]; sections: Section[]; loyalty_cards: LoyaltyCard[] } = {
  sections: SECTIONS.map((s) => ({ ...s })),
  shops: [fromPreset(PRESET_SHOPS[0]), fromPreset(PRESET_SHOPS[2])],
  loyalty_cards: [
    { id: uid(), name: "Clubcard", shop_id: "tesco", number: "5012345678900", format: "ean13", owner: null },
    { id: uid(), name: "Lidl Plus", shop_id: "lidl", number: "LIDLPLUS-4930-2210", format: "qr", owner: USER.id },
  ],
  items: [
    makeItem("Semi-skimmed milk", { quantity: "2 pints" }),
    makeItem("Bananas", { quantity: "6" }),
    makeItem("Warburtons toastie", { added_by: "user-emily", added_by_name: "Emily" }),
    makeItem("Chicken thighs", { quantity: "1kg", note: "free range", shop_id: "tesco" }),
    makeItem("Fish fingers", { added_by: "user-emily", added_by_name: "Emily" }),
    makeItem("PG Tips", { quantity: "240 bags", shop_id: "lidl" }),
    makeItem("Washing up liquid"),
    makeItem("Birthday candles", { note: "for Sunday", added_by: "user-emily", added_by_name: "Emily" }),
    makeItem("Crumpets", { done: true, completed: now() }),
    makeItem("Onions", { done: true, completed: now() }),
  ],
};

type Listener = (msg: { state: State }) => void;
const listeners = new Set<Listener>();

function snapshot(): State {
  return {
    items: db.items.map((i) => ({ ...i })),
    shops: db.shops.map((s) => ({ ...s, section_order: [...s.section_order] })),
    sections: db.sections.map((s) => ({ ...s })),
    loyalty_cards: db.loyalty_cards.filter((c) => c.owner == null || c.owner === USER.id).map((c) => ({ ...c })),
    user_id: USER.id,
  };
}

function push(): void {
  const s = snapshot();
  setTimeout(() => listeners.forEach((l) => l({ state: s })), 30);
}

class WsError extends Error {
  code: string;
  constructor(code: string, message: string) {
    super(message);
    this.code = code;
  }
}

function need<T>(v: T | undefined, what: string): T {
  if (v === undefined) throw new WsError("not_found", `${what} not found`);
  return v;
}

const pick = <T extends object>(src: Record<string, unknown>, keys: (keyof T)[]): Partial<T> => {
  const out: Partial<T> = {};
  for (const k of keys) if (k in src) (out as Record<string, unknown>)[k as string] = src[k as string];
  return out;
};

type Msg = Record<string, unknown> & { type: string };

function handle(msg: Msg): unknown {
  const m = msg as Record<string, any>;
  switch (msg.type) {
    case "trolley/item/add": {
      const item = makeItem(String(m.name), {
        quantity: m.quantity ?? "", note: m.note ?? "", shop_id: m.shop_id ?? null,
        ...(m.section_id ? { section_id: m.section_id } : {}),
      });
      db.items.push(item);
      push();
      return item;
    }
    case "trolley/item/update": {
      const item = need(db.items.find((i) => i.id === m.item_id), "Item");
      Object.assign(item, pick<Item>(m, ["name", "quantity", "note", "shop_id", "section_id", "done"]));
      if ("section_id" in m) learned[item.name.toLowerCase()] = m.section_id;
      if ("done" in m) item.completed = m.done ? now() : null;
      push();
      return item;
    }
    case "trolley/item/remove":
      db.items = db.items.filter((i) => i.id !== m.item_id);
      push();
      return {};
    case "trolley/items/clear_done":
      db.items = db.items.filter((i) => !(i.done && (!m.shop_id || i.shop_id === m.shop_id || i.shop_id == null)));
      push();
      return {};
    case "trolley/suggest": {
      const q = String(m.query).toLowerCase();
      const seen = new Set<string>();
      const out: { name: string; section_id: string }[] = [];
      for (const i of db.items) {
        const k = i.name.toLowerCase();
        if (k.includes(q) && !seen.has(k)) {
          seen.add(k);
          out.push({ name: i.name, section_id: i.section_id });
        }
      }
      for (const [name, section_id] of Object.entries(DICTIONARY)) {
        if (name.includes(q) && !seen.has(name)) {
          seen.add(name);
          out.push({ name: name[0].toUpperCase() + name.slice(1), section_id });
        }
      }
      return out.slice(0, 8);
    }
    case "trolley/shop/add": {
      const preset = PRESET_SHOPS.find((p) => p.id === m.preset_id);
      let shop: Shop;
      if (preset) shop = fromPreset(preset);
      else {
        const base = String(m.name ?? "shop").toLowerCase().replace(/[^a-z0-9]+/g, "_");
        shop = { id: db.shops.some((s) => s.id === base) ? `${base}_${uid()}` : base, name: String(m.name), preset_id: null,
          icon: m.icon ?? "mdi:store", color: m.color ?? "#607d8b", section_order: db.sections.map((s) => s.id) };
      }
      if (db.shops.some((s) => s.id === shop.id)) throw new WsError("already_exists", "Shop already added");
      db.shops.push(shop);
      push();
      return shop;
    }
    case "trolley/shop/update": {
      const shop = need(db.shops.find((s) => s.id === m.shop_id), "Shop");
      Object.assign(shop, pick<Shop>(m, ["name", "icon", "color", "section_order"]));
      push();
      return shop;
    }
    case "trolley/shop/remove":
      db.shops = db.shops.filter((s) => s.id !== m.shop_id);
      db.items.forEach((i) => i.shop_id === m.shop_id && (i.shop_id = null));
      push();
      return {};
    case "trolley/shop/reorder":
      db.shops = (m.shop_ids as string[]).map((id) => need(db.shops.find((s) => s.id === id), "Shop"));
      push();
      return {};
    case "trolley/section/add": {
      const section: Section = { id: `custom_${uid()}`, name: String(m.name), icon: m.icon ?? "mdi:tag-outline" };
      db.sections.splice(db.sections.length - 1, 0, section);
      db.shops.forEach((s) => {
        const at = s.section_order.indexOf("other");
        s.section_order.splice(at < 0 ? s.section_order.length : at, 0, section.id);
      });
      push();
      return section;
    }
    case "trolley/section/update": {
      const section = need(db.sections.find((s) => s.id === m.section_id), "Section");
      Object.assign(section, pick<Section>(m, ["name", "icon"]));
      push();
      return section;
    }
    case "trolley/section/remove":
      if (m.section_id === "other") throw new WsError("invalid", "Other can't be removed");
      db.sections = db.sections.filter((s) => s.id !== m.section_id);
      db.shops.forEach((s) => (s.section_order = s.section_order.filter((id) => id !== m.section_id)));
      db.items.forEach((i) => i.section_id === m.section_id && (i.section_id = "other"));
      push();
      return {};
    case "trolley/loyalty/add": {
      const card: LoyaltyCard = { id: uid(), name: m.name, number: m.number, format: m.format, shop_id: m.shop_id ?? null,
        owner: m.owner_only ? USER.id : null };
      db.loyalty_cards.push(card);
      push();
      return card;
    }
    case "trolley/loyalty/update": {
      const card = need(db.loyalty_cards.find((c) => c.id === m.card_id), "Card");
      Object.assign(card, pick<LoyaltyCard>(m, ["name", "number", "format", "shop_id"]));
      if ("owner_only" in m) card.owner = m.owner_only ? USER.id : null;
      push();
      return card;
    }
    case "trolley/loyalty/remove":
      db.loyalty_cards = db.loyalty_cards.filter((c) => c.id !== m.card_id);
      push();
      return {};
    case "trolley/presets":
      return { shops: PRESET_SHOPS, sections: SECTIONS } satisfies Presets;
    default:
      throw new WsError("unknown_command", `Unknown command ${msg.type}`);
  }
}

export function createMockHass(): HomeAssistant {
  return {
    user: { id: USER.id, name: USER.name },
    connection: {
      async subscribeMessage<T>(cb: (msg: T) => void, msg: Record<string, unknown>) {
        if (msg.type !== "trolley/subscribe") throw new WsError("unknown_command", String(msg.type));
        const l = cb as unknown as Listener;
        listeners.add(l);
        setTimeout(() => l({ state: snapshot() }), 100);
        return () => {
          listeners.delete(l);
        };
      },
    },
    async callWS<T>(msg: Msg): Promise<T> {
      await new Promise((r) => setTimeout(r, 40));
      console.debug("[mock] callWS", msg);
      return structuredClone(handle(msg)) as T;
    },
  };
}
