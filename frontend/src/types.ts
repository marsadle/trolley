// Types mirroring DESIGN.md "Persistent model" and "Websocket API (card contract)".

export type BarcodeFormat = "qr" | "code128" | "ean13" | "ean8" | "upca" | "code39" | "aztec";

export const BARCODE_FORMATS: BarcodeFormat[] = ["ean13", "code128", "qr", "ean8", "upca", "code39", "aztec"];

export interface Item {
  id: string;
  name: string;
  quantity: string;
  note: string;
  section_id: string;
  shop_id: string | null;
  done: boolean;
  added_by: string | null;
  added_by_name: string | null;
  created: string;
  completed: string | null;
}

export interface Shop {
  id: string;
  name: string;
  preset_id?: string | null;
  icon: string;
  color: string;
  section_order: string[];
}

export interface Section {
  id: string;
  name: string;
  icon: string;
}

export interface LoyaltyCard {
  id: string;
  name: string;
  shop_id: string | null;
  number: string;
  format: BarcodeFormat;
  owner: string | null;
}

export interface State {
  items: Item[];
  shops: Shop[];
  sections: Section[];
  loyalty_cards: LoyaltyCard[];
  user_id: string;
}

export interface PresetLoyalty {
  name: string;
  format: BarcodeFormat;
  static: boolean;
  note?: string;
}

export interface ShopPreset {
  id: string;
  name: string;
  icon: string;
  color: string;
  section_order: string[];
  loyalty: PresetLoyalty | null;
}

export interface Presets {
  shops: ShopPreset[];
  sections: Section[];
}

export interface Suggestion {
  name: string;
  section_id: string;
}

export interface SubscriptionEvent {
  state: State;
}

// Minimal slice of the HA frontend objects the card uses.
export type Unsubscribe = () => Promise<void> | void;

export interface HassConnection {
  subscribeMessage<T>(callback: (msg: T) => void, msg: Record<string, unknown>): Promise<Unsubscribe>;
}

export interface HomeAssistant {
  connection: HassConnection;
  callWS<T>(msg: Record<string, unknown> & { type: string }): Promise<T>;
  user?: { id: string; name: string; is_admin?: boolean };
  themes?: { darkMode?: boolean };
  language?: string;
}

export interface TrolleyCardConfig {
  type: string;
  shop?: string;
  compact?: boolean;
}

declare global {
  interface Window {
    customCards?: Array<{ type: string; name: string; description: string; preview?: boolean; documentationURL?: string }>;
  }
}
