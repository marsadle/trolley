import type { Item, Section, Shop, State } from "./types";

export function initials(name: string | null | undefined): string {
  if (!name) return "";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "";
  const letters = parts.length === 1 ? parts[0].slice(0, 2) : parts[0][0] + parts[parts.length - 1][0];
  return letters.toUpperCase();
}

export function hueFor(text: string): number {
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) % 360;
  return h;
}

const HEX_COLOUR = /^#[0-9a-f]{6}$/i;

/** A colour that is safe to put in a style attribute, or undefined. */
export function safeColour(value: unknown): string | undefined {
  return typeof value === "string" && HEX_COLOUR.test(value) ? value : undefined;
}

/** Drop any shop colour that isn't a plain #rrggbb before it reaches a style string. */
export function withSafeColours<T extends { color?: string }>(shops: T[]): T[] {
  return shops.map((s) => ({ ...s, color: safeColour(s.color) }));
}

/** Black or white text for a given background colour. */
export function contrastText(hex: string | undefined): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex ?? "");
  if (!m) return "#fff";
  const n = parseInt(m[1], 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  const lum = 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  return lum > 0.45 ? "#000" : "#fff";
}

/** Section order for a tab: the shop's section_order, then any sections it misses. */
export function sectionOrder(state: State, shop: Shop | undefined): Section[] {
  const byId = new Map(state.sections.map((s) => [s.id, s]));
  if (!shop) return state.sections.slice();
  const out: Section[] = [];
  const seen = new Set<string>();
  for (const id of shop.section_order ?? []) {
    const s = byId.get(id);
    if (s && !seen.has(id)) {
      out.push(s);
      seen.add(id);
    }
  }
  const other = state.sections.filter((s) => !seen.has(s.id));
  // Keep `other` last even if the shop order misses newer sections.
  const otherIdx = out.findIndex((s) => s.id === "other");
  if (otherIdx >= 0) out.splice(otherIdx, 0, ...other.filter((s) => s.id !== "other"));
  else out.push(...other);
  return out;
}

export function itemsForTab(items: Item[], tab: string): Item[] {
  if (tab === "all") return items;
  return items.filter((i) => i.shop_id === tab || i.shop_id == null);
}

export interface Group {
  section: Section;
  items: Item[];
}

export function groupItems(state: State, items: Item[], shop: Shop | undefined): Group[] {
  const order = sectionOrder(state, shop);
  const known = new Set(order.map((s) => s.id));
  const buckets = new Map<string, Item[]>();
  for (const item of items) {
    const sid = known.has(item.section_id) ? item.section_id : "other";
    let arr = buckets.get(sid);
    if (!arr) buckets.set(sid, (arr = []));
    arr.push(item);
  }
  const groups: Group[] = [];
  for (const section of order) {
    const arr = buckets.get(section.id);
    if (arr?.length) groups.push({ section, items: arr });
  }
  // Items in "other" when no "other" section exists at all.
  if (!known.has("other") && buckets.get("other")?.length) {
    groups.push({ section: { id: "other", name: "Other", icon: "mdi:dots-horizontal" }, items: buckets.get("other")! });
  }
  return groups;
}

export function errorMessage(err: unknown): string {
  if (err && typeof err === "object" && "message" in err) return String((err as { message: unknown }).message);
  return String(err);
}

export function subtitle(item: Item): string {
  return [item.quantity, item.note].filter((s) => s && s.trim()).join(" · ");
}

export function fireEvent<T>(node: HTMLElement, type: string, detail?: T): void {
  node.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
}
