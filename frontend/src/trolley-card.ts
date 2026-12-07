import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from "lit";
import { repeat } from "lit/directives/repeat.js";
import { renderBarcode, isDrawable } from "./barcode";
import { STR } from "./strings";
import { baseStyles } from "./styles";
import type {
  HassConnection,
  HomeAssistant,
  Item,
  LoyaltyCard,
  Shop,
  State,
  SubscriptionEvent,
  Suggestion,
  TrolleyCardConfig,
  Unsubscribe,
} from "./types";
import {
  contrastText,
  errorMessage,
  groupItems,
  hueFor,
  initials,
  itemsForTab,
  subtitle,
  withSafeColours,
} from "./util";

interface Toast {
  text: string;
  action?: { label: string; run: () => void };
  error?: boolean;
}

interface EditDraft {
  id: string;
  name: string;
  quantity: string;
  note: string;
  shop_id: string | null;
  section_id: string;
}

const SWIPE_THRESHOLD = 96;

export class TrolleyCard extends LitElement {
  static override properties = {
    _config: { state: true },
    _state: { state: true },
    _tab: { state: true },
    _shopMode: { state: true },
    _doneOpen: { state: true },
    _edit: { state: true },
    _settingsOpen: { state: true },
    _overlayCard: { state: true },
    _toast: { state: true },
    _input: { state: true },
    _newShop: { state: true },
    _suggestions: { state: true },
    _activeSuggestion: { state: true },
  };

  declare _config: TrolleyCardConfig;
  declare _state: State | undefined;
  declare _tab: string;
  declare _shopMode: boolean;
  declare _doneOpen: boolean;
  declare _edit: EditDraft | undefined;
  declare _settingsOpen: boolean;
  declare _overlayCard: LoyaltyCard | undefined;
  declare _toast: Toast | undefined;
  declare _input: string;
  declare _newShop: string | null;
  declare _suggestions: Suggestion[];
  declare _activeSuggestion: number;

  private _hass?: HomeAssistant;
  private _conn?: HassConnection;
  private _unsub?: Promise<Unsubscribe | undefined>;
  private _toastTimer?: number;
  private _suggestTimer?: number;
  private _suggestSeq = 0;
  private _suppressClick = false;

  constructor() {
    super();
    this._config = { type: "custom:trolley-card" };
    this._tab = "all";
    this._shopMode = false;
    this._doneOpen = false;
    this._settingsOpen = false;
    this._input = "";
    this._newShop = null;
    this._suggestions = [];
    this._activeSuggestion = -1;
  }

  // ---- Lovelace API -------------------------------------------------------

  static getStubConfig(): Partial<TrolleyCardConfig> {
    return { shop: "all", compact: false };
  }

  static getConfigElement(): HTMLElement {
    return document.createElement("trolley-card-editor");
  }

  setConfig(config: TrolleyCardConfig): void {
    if (!config) throw new Error("Invalid configuration");
    const prevShop = this._config?.shop;
    this._config = { ...config };
    if (config.shop !== prevShop) this._tab = config.shop || "all";
  }

  getCardSize(): number {
    return 3 + Math.min(10, this._state?.items.filter((i) => !i.done).length ?? 3);
  }

  getGridOptions() {
    return { columns: "full", min_columns: 6, rows: "auto" };
  }

  // hass changes constantly; keep it non-reactive and only react to a new connection.
  set hass(hass: HomeAssistant) {
    this._hass = hass;
    if (hass?.connection && hass.connection !== this._conn && this.isConnected) this._subscribe();
  }

  get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (this._hass?.connection) this._subscribe();
    window.addEventListener("keydown", this._onEscape);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("keydown", this._onEscape);
    this._unsubscribe();
    window.clearTimeout(this._toastTimer);
    window.clearTimeout(this._suggestTimer);
  }

  private _onEscape = (e: KeyboardEvent): void => {
    if (e.key !== "Escape") return;
    if (this._overlayCard) this._overlayCard = undefined;
    else if (this._edit) this._edit = undefined;
  };

  private _subscribe(): void {
    const hass = this._hass;
    if (!hass?.connection) return;
    if (this._unsub && this._conn === hass.connection) return;
    this._unsubscribe();
    this._conn = hass.connection;
    this._unsub = hass.connection
      .subscribeMessage<SubscriptionEvent>((msg) => {
        if (msg?.state) this._state = { ...msg.state, shops: withSafeColours(msg.state.shops) };
      }, { type: "trolley/subscribe" })
      .catch((err) => {
        this._showError(err);
        this._unsub = undefined;
        return undefined;
      });
  }

  private _unsubscribe(): void {
    const p = this._unsub;
    this._unsub = undefined;
    this._conn = undefined;
    p?.then((un) => un?.()).catch(() => undefined);
  }

  // ---- Helpers ------------------------------------------------------------

  private async _ws<T = unknown>(msg: Record<string, unknown> & { type: string }): Promise<T> {
    if (!this._hass) throw new Error("Not connected");
    return this._hass.callWS<T>(msg);
  }

  private _showToast(toast: Toast, ms = 5000): void {
    window.clearTimeout(this._toastTimer);
    this._toast = toast;
    this._toastTimer = window.setTimeout(() => (this._toast = undefined), ms);
  }

  private _showError(err: unknown): void {
    this._showToast({ text: STR.error(errorMessage(err)), error: true }, 6000);
  }

  private get _shop(): Shop | undefined {
    return this._state?.shops.find((s) => s.id === this._tab);
  }

  /** Optimistically patch items locally; the next push from the server wins. */
  private _patchItems(fn: (items: Item[]) => Item[]): void {
    if (!this._state) return;
    this._state = { ...this._state, items: fn(this._state.items) };
  }

  // ---- Actions ------------------------------------------------------------

  private async _toggleDone(item: Item): Promise<void> {
    const done = !item.done;
    const before = this._state;
    this._patchItems((items) =>
      items.map((i) => (i.id === item.id ? { ...i, done, completed: done ? new Date().toISOString() : null } : i)),
    );
    try {
      await this._ws({ type: "trolley/item/update", item_id: item.id, done });
    } catch (err) {
      if (this._state && before) this._state = before;
      this._showError(err);
    }
  }

  private _parseShopToken(text: string): { name: string; shopId: string | null | undefined } {
    // "@tesco milk" or "milk @tes" picks a shop by id or name prefix.
    const shops = this._state?.shops ?? [];
    let shopId: string | null | undefined;
    const name = text
      .replace(/(^|\s)@(\S+)/g, (whole, lead: string, token: string) => {
        const t = token.toLowerCase().replace(/[^a-z0-9]/g, "");
        if (!t) return whole;
        const shop = shops.find(
          (s) => s.id === t || s.name.toLowerCase().replace(/[^a-z0-9]/g, "").startsWith(t),
        );
        if (!shop) return whole;
        shopId = shop.id;
        return lead;
      })
      .replace(/\s+/g, " ")
      .trim();
    return { name, shopId };
  }

  private async _addItem(raw: string, sectionId?: string): Promise<void> {
    const { name, shopId } = this._parseShopToken(raw);
    if (!name) return;
    const shop_id = shopId !== undefined ? shopId : this._newShop;
    this._input = "";
    this._suggestions = [];
    this._activeSuggestion = -1;
    const msg: Record<string, unknown> & { type: string } = { type: "trolley/item/add", name };
    if (shop_id) msg.shop_id = shop_id;
    if (sectionId) msg.section_id = sectionId;
    let tempId: string | undefined;
    if (sectionId && this._state) {
      tempId = `tmp-${Date.now()}`;
      const temp: Item = {
        id: tempId,
        name,
        quantity: "",
        note: "",
        section_id: sectionId,
        shop_id: shop_id ?? null,
        done: false,
        added_by: this._state.user_id,
        added_by_name: this._hass?.user?.name ?? null,
        created: new Date().toISOString(),
        completed: null,
      };
      this._patchItems((items) => [...items, temp]);
    }
    try {
      await this._ws<Item>(msg);
    } catch (err) {
      if (tempId) this._patchItems((items) => items.filter((i) => i.id !== tempId));
      this._input = raw;
      this._showError(err);
    }
  }

  private async _removeItem(item: Item): Promise<void> {
    this._patchItems((items) => items.filter((i) => i.id !== item.id));
    try {
      await this._ws({ type: "trolley/item/remove", item_id: item.id });
      this._showToast({
        text: STR.removed(item.name),
        action: { label: STR.undo, run: () => this._restoreItem(item) },
      });
    } catch (err) {
      this._showError(err);
    }
  }

  private async _restoreItem(item: Item): Promise<void> {
    this._toast = undefined;
    const msg: Record<string, unknown> & { type: string } = {
      type: "trolley/item/add",
      name: item.name,
      section_id: item.section_id,
    };
    if (item.quantity) msg.quantity = item.quantity;
    if (item.note) msg.note = item.note;
    if (item.shop_id) msg.shop_id = item.shop_id;
    try {
      const added = await this._ws<Item>(msg);
      if (item.done && added?.id) await this._ws({ type: "trolley/item/update", item_id: added.id, done: true });
    } catch (err) {
      this._showError(err);
    }
  }

  private async _clearDone(): Promise<void> {
    const tab = this._tab;
    this._patchItems((items) => items.filter((i) => !(i.done && (tab === "all" || i.shop_id === tab || i.shop_id == null))));
    try {
      await this._ws(tab === "all" ? { type: "trolley/items/clear_done" } : { type: "trolley/items/clear_done", shop_id: tab });
      this._showToast({ text: STR.cleared }, 2500);
    } catch (err) {
      this._showError(err);
    }
  }

  // ---- Add bar / suggestions -------------------------------------------

  private _onInput(e: InputEvent): void {
    this._input = (e.target as HTMLInputElement).value;
    this._activeSuggestion = -1;
    window.clearTimeout(this._suggestTimer);
    const query = this._parseShopToken(this._input).name;
    if (!query) {
      this._suggestions = [];
      return;
    }
    this._suggestTimer = window.setTimeout(async () => {
      const seq = ++this._suggestSeq;
      try {
        const res = await this._ws<Suggestion[]>({ type: "trolley/suggest", query });
        if (seq === this._suggestSeq && this._input) this._suggestions = (res ?? []).slice(0, 8);
      } catch {
        /* suggestions are best effort */
      }
    }, 150);
  }

  private _onKeyDown(e: KeyboardEvent): void {
    const n = this._suggestions.length;
    if (e.key === "ArrowDown" && n) {
      e.preventDefault();
      this._activeSuggestion = (this._activeSuggestion + 1) % n;
    } else if (e.key === "ArrowUp" && n) {
      e.preventDefault();
      this._activeSuggestion = (this._activeSuggestion - 1 + n) % n;
    } else if (e.key === "Escape") {
      this._suggestions = [];
      this._activeSuggestion = -1;
    } else if (e.key === "Enter" && !e.isComposing) {
      e.preventDefault();
      const s = this._suggestions[this._activeSuggestion];
      if (s) this._pickSuggestion(s);
      else this._addFromInput();
    }
  }

  private _addFromInput(): void {
    const text = this._input.trim();
    if (!text) return;
    const name = this._parseShopToken(text).name.toLowerCase();
    const match = this._suggestions.find((s) => s.name.toLowerCase() === name);
    this._addItem(text, match?.section_id);
  }

  private _pickSuggestion(s: Suggestion): void {
    // Keep any @shop token the user typed.
    const token = /(^|\s)@\S+/.exec(this._input)?.[0] ?? "";
    this._addItem(`${s.name}${token}`, s.section_id);
    this.renderRoot.querySelector<HTMLInputElement>(".add-input")?.focus();
  }

  // ---- Swipe to delete ---------------------------------------------------

  private _onPointerDown(e: PointerEvent, item: Item): void {
    if (this._shopMode || (e.pointerType === "mouse" && e.button !== 0)) return;
    const wrap = e.currentTarget as HTMLElement;
    const row = wrap.querySelector<HTMLElement>(".row")!;
    const startX = e.clientX;
    const startY = e.clientY;
    let mode: "idle" | "swipe" | "scroll" = "idle";
    let dx = 0;
    const move = (ev: PointerEvent) => {
      if (ev.pointerId !== e.pointerId) return;
      const mx = ev.clientX - startX;
      const my = ev.clientY - startY;
      if (mode === "idle") {
        if (Math.abs(my) > 10 && Math.abs(my) > Math.abs(mx)) mode = "scroll";
        else if (mx < -10 && Math.abs(mx) > Math.abs(my)) {
          mode = "swipe";
          try {
            wrap.setPointerCapture(e.pointerId);
          } catch {
            /* pointer already gone */
          }
          wrap.classList.add("swiping");
        }
      }
      if (mode === "swipe") {
        dx = Math.min(0, mx);
        row.style.transform = `translateX(${dx}px)`;
        wrap.classList.toggle("armed", dx < -SWIPE_THRESHOLD);
      }
    };
    const end = (ev: PointerEvent) => {
      if (ev.pointerId !== e.pointerId) return;
      wrap.removeEventListener("pointermove", move);
      wrap.removeEventListener("pointerup", end);
      wrap.removeEventListener("pointercancel", end);
      wrap.classList.remove("swiping");
      if (mode !== "swipe") return;
      this._suppressClick = true;
      setTimeout(() => (this._suppressClick = false), 50);
      const cancelled = ev.type === "pointercancel";
      if (!cancelled && dx < -SWIPE_THRESHOLD) {
        row.style.transform = `translateX(-110%)`;
        const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        setTimeout(() => this._removeItem(item), reduce ? 0 : 160);
      } else {
        row.style.transform = "";
        wrap.classList.remove("armed");
      }
    };
    wrap.addEventListener("pointermove", move);
    wrap.addEventListener("pointerup", end);
    wrap.addEventListener("pointercancel", end);
  }

  // ---- Edit sheet ---------------------------------------------------------

  private _openEdit(item: Item): void {
    if (this._suppressClick || this._shopMode || item.id.startsWith("tmp-")) return;
    this._edit = {
      id: item.id,
      name: item.name,
      quantity: item.quantity ?? "",
      note: item.note ?? "",
      shop_id: item.shop_id,
      section_id: item.section_id,
    };
  }

  private async _saveEdit(): Promise<void> {
    const draft = this._edit;
    const item = this._state?.items.find((i) => i.id === draft?.id);
    if (!draft || !item) {
      this._edit = undefined;
      return;
    }
    const msg: Record<string, unknown> & { type: string } = { type: "trolley/item/update", item_id: item.id };
    const name = draft.name.trim();
    if (name && name !== item.name) msg.name = name;
    if (draft.quantity.trim() !== (item.quantity ?? "")) msg.quantity = draft.quantity.trim();
    if (draft.note.trim() !== (item.note ?? "")) msg.note = draft.note.trim();
    if (draft.shop_id !== item.shop_id) msg.shop_id = draft.shop_id;
    if (draft.section_id !== item.section_id) msg.section_id = draft.section_id;
    this._edit = undefined;
    if (Object.keys(msg).length === 2) return;
    const { type: _type, item_id: _id, ...patch } = msg;
    this._patchItems((items) => items.map((i) => (i.id === item.id ? ({ ...i, ...patch } as Item) : i)));
    try {
      await this._ws<Item>(msg);
    } catch (err) {
      this._showError(err);
    }
  }

  private _deleteFromEdit(): void {
    const item = this._state?.items.find((i) => i.id === this._edit?.id);
    this._edit = undefined;
    if (item) this._removeItem(item);
  }

  // ---- Settings ------------------------------------------------------------

  private _openSettings(): void {
    this._settingsOpen = true;
  }

  // ---- Render -----------------------------------------------------------

  protected override willUpdate(changed: PropertyValues): void {
    // Fall back to "all" if the selected shop disappears.
    if (changed.has("_state") && this._state && this._tab !== "all" && !this._shop) {
      this._tab = "all";
      this._shopMode = false;
    }
  }

  protected override render(): TemplateResult {
    const state = this._state;
    const shop = this._shop;
    const accent = shop?.color;
    const style = accent ? `--tr-accent:${accent};--tr-on-accent:${contrastText(accent)}` : "";
    return html`
      <ha-card style=${style} class=${this._shopMode ? "shop-mode" : this._config.compact ? "compact" : ""}>
        ${state ? this._renderBody(state, shop) : html`<div class="empty">${STR.loading}</div>`}
      </ha-card>
      ${this._edit && state ? this._renderEdit(state) : nothing}
      ${this._settingsOpen && state
        ? html`<trolley-settings
            .hass=${this._hass}
            .state=${state}
            @close=${() => (this._settingsOpen = false)}
            @toast=${(e: CustomEvent<string>) => this._showToast({ text: e.detail })}
            @error=${(e: CustomEvent<unknown>) => this._showError(e.detail)}
          ></trolley-settings>`
        : nothing}
      ${this._overlayCard ? this._renderOverlay(this._overlayCard) : nothing}
      ${this._toast ? this._renderToast(this._toast) : nothing}
    `;
  }

  private _renderBody(state: State, shop: Shop | undefined): TemplateResult {
    const items = itemsForTab(state.items, this._tab);
    const open = items.filter((i) => !i.done);
    const done = items.filter((i) => i.done);
    const groups = groupItems(state, open, shop);
    const cards = shop ? state.loyalty_cards.filter((c) => c.shop_id === shop.id) : [];
    return html`
      ${this._renderTabs(state, shop)}
      ${this._shopMode && cards.length
        ? html`<div class="loyalty">
            ${cards.map(
              (c) => html`<button class="loyalty-btn" @click=${() => (this._overlayCard = c)}>
                <ha-icon icon="mdi:card-account-details-outline"></ha-icon>
                <span>${STR.showCard(c.name)}</span>
              </button>`,
            )}
          </div>`
        : nothing}
      ${this._renderAddBar(state)}
      <div class="list">
        ${groups.length === 0
          ? html`<div class="empty">
              <ha-icon icon="mdi:cart-outline"></ha-icon>
              <span>${shop ? STR.emptyShop : STR.empty}</span>
            </div>`
          : groups.map(
              (g) => html`<section>
                <h3 class="section-head">
                  <ha-icon icon=${g.section.icon || "mdi:tag-outline"}></ha-icon>${g.section.name}
                  <span class="count">${g.items.length}</span>
                </h3>
                ${repeat(g.items, (i) => i.id, (i) => this._renderItem(state, i))}
              </section>`,
            )}
        ${done.length ? this._renderDone(state, done) : nothing}
      </div>
    `;
  }

  private _renderTabs(state: State, shop: Shop | undefined): TemplateResult {
    const tab = (id: string, label: string, color?: string, icon?: string) => {
      const selected = this._tab === id;
      const style = selected && color ? `background:${color};color:${contrastText(color)}` : color ? `--dot:${color}` : "";
      return html`<button
        class="tab ${selected ? "selected" : ""}"
        role="tab"
        aria-selected=${selected ? "true" : "false"}
        style=${style}
        @click=${() => {
          this._tab = id;
          if (id === "all") this._shopMode = false;
        }}
      >
        ${color && !selected ? html`<span class="dot"></span>` : nothing}
        ${icon && selected ? html`<ha-icon icon=${icon}></ha-icon>` : nothing}${label}
      </button>`;
    };
    return html`<div class="top">
      <div class="tabs" role="tablist">
        ${tab("all", STR.all)} ${state.shops.map((s) => tab(s.id, s.name, s.color, s.icon))}
      </div>
      ${shop
        ? html`<button
            class="icon-btn ${this._shopMode ? "active" : ""}"
            title=${this._shopMode ? STR.exitShopMode : STR.shopMode}
            aria-label=${this._shopMode ? STR.exitShopMode : STR.shopMode}
            aria-pressed=${this._shopMode ? "true" : "false"}
            @click=${() => (this._shopMode = !this._shopMode)}
          >
            <ha-icon icon=${this._shopMode ? "mdi:cart-check" : "mdi:cart-outline"}></ha-icon>
          </button>`
        : nothing}
      ${this._shopMode
        ? nothing
        : html`<button class="icon-btn" title=${STR.settings} aria-label=${STR.settings} @click=${this._openSettings}>
            <ha-icon icon="mdi:cog-outline"></ha-icon>
          </button>`}
    </div>`;
  }

  private _renderAddBar(state: State): TemplateResult {
    const chipShop = state.shops.find((s) => s.id === this._newShop);
    const sectionName = (id: string) => state.sections.find((s) => s.id === id)?.name ?? "";
    return html`<div class="add-wrap">
      <div class="add-bar">
        <label class="shop-chip" style=${chipShop ? `--dot:${chipShop.color}` : ""} title=${STR.shopFor}>
          <span class="dot ${chipShop ? "" : "any"}"></span>
          <span class="chip-label">${chipShop ? chipShop.name : STR.anyShop}</span>
          <select
            aria-label=${STR.shopFor}
            .value=${this._newShop ?? ""}
            @change=${(e: Event) => (this._newShop = (e.target as HTMLSelectElement).value || null)}
          >
            <option value="">${STR.anyShop}</option>
            ${state.shops.map((s) => html`<option value=${s.id} ?selected=${s.id === this._newShop}>${s.name}</option>`)}
          </select>
        </label>
        <input
          class="add-input"
          type="text"
          enterkeyhint="done"
          autocomplete="off"
          autocapitalize="sentences"
          placeholder=${STR.addPlaceholder}
          aria-label=${STR.addPlaceholder}
          role="combobox"
          aria-expanded=${this._suggestions.length ? "true" : "false"}
          .value=${this._input}
          @input=${this._onInput}
          @keydown=${this._onKeyDown}
          @blur=${() => setTimeout(() => (this._suggestions = []), 150)}
        />
        <button class="add-btn" aria-label=${STR.add} ?disabled=${!this._input.trim()} @click=${this._addFromInput}>
          <ha-icon icon="mdi:plus"></ha-icon>
        </button>
      </div>
      ${this._suggestions.length
        ? html`<ul class="suggestions" role="listbox">
            ${this._suggestions.map(
              (s, idx) => html`<li
                role="option"
                aria-selected=${idx === this._activeSuggestion ? "true" : "false"}
                @pointerdown=${(e: Event) => e.preventDefault()}
                @click=${() => this._pickSuggestion(s)}
              >
                <span>${s.name}</span><span class="sugg-section">${sectionName(s.section_id)}</span>
              </li>`,
            )}
          </ul>`
        : nothing}
    </div>`;
  }

  private _renderItem(state: State, item: Item): TemplateResult {
    const sub = subtitle(item);
    const shop = this._tab === "all" && item.shop_id ? state.shops.find((s) => s.id === item.shop_id) : undefined;
    const who = item.added_by_name ?? "";
    const ini = initials(who);
    return html`<div class="row-wrap" @pointerdown=${(e: PointerEvent) => this._onPointerDown(e, item)}>
      <div class="row-delete" aria-hidden="true"><ha-icon icon="mdi:trash-can-outline"></ha-icon></div>
      <div class="row ${item.done ? "done" : ""}" @click=${() => this._openEdit(item)}>
        <button
          class="check ${item.done ? "on" : ""}"
          role="checkbox"
          aria-checked=${item.done ? "true" : "false"}
          aria-label=${item.done ? `${STR.uncheck}: ${item.name}` : `${STR.check}: ${item.name}`}
          @click=${(e: Event) => {
            e.stopPropagation();
            this._toggleDone(item);
          }}
        >
          <ha-icon icon="mdi:check"></ha-icon>
        </button>
        <div class="text">
          <div class="name">${item.name}</div>
          ${sub ? html`<div class="sub">${sub}</div>` : nothing}
        </div>
        ${shop ? html`<span class="shop-tag" style="--dot:${shop.color}" title=${shop.name}></span>` : nothing}
        ${ini && !this._shopMode
          ? html`<span class="who" style="--hue:${hueFor(who)}" title=${STR.addedBy(who)}>${ini}</span>`
          : nothing}
      </div>
    </div>`;
  }

  private _renderDone(state: State, done: Item[]): TemplateResult {
    return html`<section class="done-group">
      <div class="done-head">
        <button class="done-toggle" aria-expanded=${this._doneOpen ? "true" : "false"} @click=${() => (this._doneOpen = !this._doneOpen)}>
          <ha-icon icon=${this._doneOpen ? "mdi:chevron-down" : "mdi:chevron-right"}></ha-icon>
          ${STR.inTrolley(done.length)}
        </button>
        <button class="pill-btn small" @click=${this._clearDone}>
          <ha-icon icon="mdi:broom"></ha-icon>${STR.clear}
        </button>
      </div>
      ${this._doneOpen ? repeat(done, (i) => i.id, (i) => this._renderItem(state, i)) : nothing}
    </section>`;
  }

  private _renderEdit(state: State): TemplateResult {
    const d = this._edit!;
    const set = (patch: Partial<EditDraft>) => (this._edit = { ...d, ...patch });
    const original = state.items.find((i) => i.id === d.id);
    return html`<div class="scrim" @click=${(e: Event) => e.target === e.currentTarget && (this._edit = undefined)}>
      <div class="sheet" role="dialog" aria-modal="true" aria-label=${STR.editItem}>
        <div class="sheet-handle"></div>
        <div class="sheet-head">
          <h2>${STR.editItem}</h2>
          <button class="icon-btn plain" aria-label=${STR.close} @click=${() => (this._edit = undefined)}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        <form class="sheet-body" @submit=${(e: Event) => (e.preventDefault(), this._saveEdit())}>
          <div class="field">
            <label for="e-name">${STR.name}</label>
            <input id="e-name" class="input" .value=${d.name} @input=${(e: Event) => set({ name: (e.target as HTMLInputElement).value })} />
          </div>
          <div class="field">
            <label for="e-qty">${STR.quantity}</label>
            <input id="e-qty" class="input" placeholder=${STR.quantityPlaceholder} .value=${d.quantity}
              @input=${(e: Event) => set({ quantity: (e.target as HTMLInputElement).value })} />
          </div>
          <div class="field">
            <label for="e-note">${STR.note}</label>
            <input id="e-note" class="input" placeholder=${STR.notePlaceholder} .value=${d.note}
              @input=${(e: Event) => set({ note: (e.target as HTMLInputElement).value })} />
          </div>
          <div class="field">
            <label for="e-shop">${STR.shop}</label>
            <select id="e-shop" class="select" @change=${(e: Event) => set({ shop_id: (e.target as HTMLSelectElement).value || null })}>
              <option value="" ?selected=${!d.shop_id}>${STR.anyShop}</option>
              ${state.shops.map((s) => html`<option value=${s.id} ?selected=${s.id === d.shop_id}>${s.name}</option>`)}
            </select>
          </div>
          <div class="field">
            <label for="e-section">${STR.section}</label>
            <select id="e-section" class="select" @change=${(e: Event) => set({ section_id: (e.target as HTMLSelectElement).value })}>
              ${state.sections.map((s) => html`<option value=${s.id} ?selected=${s.id === d.section_id}>${s.name}</option>`)}
            </select>
            ${original && original.section_id !== d.section_id ? html`<div class="hint">${STR.sectionLearnHint}</div>` : nothing}
          </div>
          <button type="submit" hidden></button>
        </form>
        <div class="sheet-foot">
          <button class="pill-btn danger" @click=${this._deleteFromEdit}>
            <ha-icon icon="mdi:trash-can-outline"></ha-icon>${STR.delete}
          </button>
          <span class="spacer"></span>
          <button class="pill-btn" @click=${() => (this._edit = undefined)}>${STR.cancel}</button>
          <button class="pill-btn primary" ?disabled=${!d.name.trim()} @click=${this._saveEdit}>${STR.save}</button>
        </div>
      </div>
    </div>`;
  }

  private _renderOverlay(card: LoyaltyCard): TemplateResult {
    return html`<div
      class="overlay"
      role="dialog"
      aria-modal="true"
      aria-label=${card.name}
      @click=${() => (this._overlayCard = undefined)}
    >
      <div class="overlay-name">${card.name}</div>
      ${isDrawable(card.format) ? html`<svg class="barcode ${card.format === "qr" ? "qr" : ""}"></svg>` : nothing}
      <div class="overlay-number ${isDrawable(card.format) ? "" : "big"}">${card.number}</div>
      <div class="overlay-hint">${STR.tapToClose}</div>
    </div>`;
  }

  private _renderToast(t: Toast): TemplateResult {
    return html`<div class="toast ${t.error ? "error" : ""}" role="status" aria-live="polite">
      <span>${t.text}</span>
      ${t.action
        ? html`<button class="toast-action" @click=${() => t.action!.run()}>${t.action.label}</button>`
        : nothing}
    </div>`;
  }

  protected override updated(changed: PropertyValues): void {
    if (changed.has("_overlayCard") && this._overlayCard) {
      const card = this._overlayCard;
      const svg = this.renderRoot.querySelector<SVGSVGElement>(".overlay svg.barcode");
      if (svg && !renderBarcode(svg, card.number, card.format)) {
        svg.remove();
        this.renderRoot.querySelector(".overlay-number")?.classList.add("big");
        const hint = this.renderRoot.querySelector(".overlay-hint");
        if (hint) hint.textContent = `${STR.barcodeError} ${STR.tapToClose}`;
      }
    }
    if (changed.has("_edit") && this._edit && !changed.get("_edit")) {
      this.renderRoot.querySelector<HTMLInputElement>("#e-name")?.focus({ preventScroll: true });
    }
  }

  static override styles = [
    baseStyles,
    css`
      :host {
        display: block;
      }
      ha-card {
        padding: 12px;
        overflow: visible;
        border-radius: var(--ha-card-border-radius, 12px);
      }
      .top {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-bottom: 10px;
      }
      .tabs {
        flex: 1;
        display: flex;
        gap: 6px;
        overflow-x: auto;
        scrollbar-width: none;
        padding: 2px;
        margin: -2px;
      }
      .tabs::-webkit-scrollbar {
        display: none;
      }
      .tab {
        flex: none;
        min-height: 44px;
        padding: 0 16px;
        border-radius: var(--tr-radius);
        background: var(--tr-fill);
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-weight: 500;
        white-space: nowrap;
        transition: background 0.15s, color 0.15s;
        --mdc-icon-size: 18px;
      }
      .tab.selected {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--dot, var(--tr-accent));
        flex: none;
      }
      .dot.any {
        background: none;
        border: 2px dashed var(--tr-text-2);
      }
      .icon-btn.active {
        background: var(--tr-accent);
        color: var(--tr-on-accent, #fff);
      }

      /* Add bar */
      .add-wrap {
        position: relative;
        margin-bottom: 10px;
      }
      .add-bar {
        display: flex;
        align-items: center;
        gap: 4px;
        min-height: 52px;
        padding: 4px;
        border-radius: var(--tr-radius);
        background: var(--tr-fill);
        border: 1px solid transparent;
        transition: border-color 0.15s;
      }
      .add-bar:focus-within {
        border-color: var(--tr-accent);
      }
      .shop-chip {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: 44px;
        max-width: 40%;
        padding: 0 12px;
        border-radius: var(--tr-radius);
        background: var(--tr-fill);
        font-size: 0.85em;
        font-weight: 500;
        cursor: pointer;
        flex: none;
      }
      .chip-label {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .shop-chip select {
        position: absolute;
        inset: 0;
        opacity: 0;
        cursor: pointer;
        width: 100%;
      }
      .shop-chip:focus-within {
        outline: 2px solid var(--tr-accent);
      }
      .add-input {
        flex: 1;
        min-width: 0;
        height: 44px;
        border: none;
        outline: none;
        background: none;
        padding: 0 8px;
        font-size: 1em;
      }
      .add-input:focus-visible {
        outline: none;
      }
      .add-input::placeholder {
        color: var(--tr-text-2);
      }
      .add-btn {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: var(--tr-accent);
        color: var(--tr-on-accent, var(--text-primary-color, #fff));
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: none;
        transition: opacity 0.15s;
      }
      .add-btn[disabled] {
        opacity: 0.35;
        cursor: default;
      }
      .suggestions {
        position: absolute;
        left: 0;
        right: 0;
        top: calc(100% + 4px);
        z-index: 10;
        list-style: none;
        margin: 0;
        padding: 6px;
        border-radius: 24px;
        background: var(--tr-bg);
        box-shadow: 0 6px 24px rgba(0, 0, 0, 0.22);
        border: 1px solid var(--tr-divider);
      }
      .suggestions li {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        min-height: 44px;
        padding: 0 16px;
        border-radius: 22px;
        cursor: pointer;
      }
      .suggestions li:hover,
      .suggestions li[aria-selected="true"] {
        background: var(--tr-fill);
      }
      .sugg-section {
        color: var(--tr-text-2);
        font-size: 0.85em;
      }

      /* Loyalty */
      .loyalty {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 10px;
      }
      .loyalty-btn {
        min-height: 64px;
        border-radius: var(--tr-radius);
        background: var(--tr-accent);
        color: var(--tr-on-accent, #fff);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        font-size: 1.15em;
        font-weight: 600;
        --mdc-icon-size: 28px;
      }

      /* List */
      .list section + section {
        margin-top: 6px;
      }
      .section-head {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 10px 0 6px;
        padding: 0 14px;
        font-size: 0.85em;
        font-weight: 600;
        letter-spacing: 0.02em;
        color: var(--tr-text-2);
        --mdc-icon-size: 18px;
      }
      .section-head ha-icon {
        color: var(--tr-accent);
      }
      .section-head .count {
        margin-left: auto;
        font-weight: 500;
      }
      .row-wrap {
        position: relative;
        margin-bottom: 6px;
        border-radius: var(--tr-radius);
        overflow: hidden;
        touch-action: pan-y;
        user-select: none;
        -webkit-user-select: none;
      }
      .row-delete {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        padding-right: 22px;
        background: color-mix(in srgb, var(--tr-danger) 55%, transparent);
        color: #fff;
        border-radius: var(--tr-radius);
        opacity: 0;
        transition: background 0.15s;
      }
      .row-wrap.swiping .row-delete,
      .row-wrap.armed .row-delete {
        opacity: 1;
      }
      .row-wrap.armed .row-delete {
        background: var(--tr-danger);
      }
      .row {
        position: relative;
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 56px;
        padding: 6px 8px 6px 6px;
        border-radius: var(--tr-radius);
        background: color-mix(in srgb, var(--primary-text-color, #212121) 5%, var(--tr-bg));
        cursor: pointer;
        transition: transform 0.18s ease-out, background 0.15s;
      }
      .row-wrap.swiping .row {
        transition: none;
      }
      .row:hover {
        background: color-mix(in srgb, var(--primary-text-color, #212121) 9%, var(--tr-bg));
      }
      .check {
        width: 44px;
        height: 44px;
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        position: relative;
        --mdc-icon-size: 20px;
      }
      .check::before {
        content: "";
        position: absolute;
        inset: 8px;
        border-radius: 50%;
        border: 2px solid color-mix(in srgb, var(--tr-accent) 70%, var(--tr-text-2));
        transition: background 0.15s, border-color 0.15s;
      }
      .check ha-icon {
        position: relative;
        opacity: 0;
        color: var(--tr-on-accent, #fff);
        transition: opacity 0.15s;
      }
      .check.on::before {
        background: var(--tr-accent);
        border-color: var(--tr-accent);
      }
      .check.on ha-icon {
        opacity: 1;
      }
      .text {
        flex: 1;
        min-width: 0;
      }
      .name {
        font-size: 1em;
        font-weight: 500;
        overflow-wrap: anywhere;
      }
      .sub {
        font-size: 0.85em;
        color: var(--tr-text-2);
        margin-top: 2px;
        overflow-wrap: anywhere;
      }
      .row.done .name {
        text-decoration: line-through;
        color: var(--tr-text-2);
      }
      .shop-tag {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--dot);
        flex: none;
      }
      .who {
        width: 32px;
        height: 32px;
        flex: none;
        border-radius: 50%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 0.72em;
        font-weight: 700;
        letter-spacing: 0.02em;
        color: hsl(var(--hue) 60% 30%);
        background: hsl(var(--hue) 70% 85%);
      }
      .empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        padding: 28px 12px;
        color: var(--tr-text-2);
        text-align: center;
        --mdc-icon-size: 40px;
      }

      /* Done group */
      .done-group {
        margin-top: 12px;
      }
      .done-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 6px;
      }
      .done-toggle {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        min-height: 44px;
        padding: 0 12px 0 6px;
        border-radius: var(--tr-radius);
        font-weight: 600;
        color: var(--tr-text-2);
      }
      .done-toggle:hover {
        background: var(--tr-fill);
      }
      .pill-btn.small {
        font-size: 0.9em;
        padding: 0 14px;
        --mdc-icon-size: 18px;
      }

      /* Compact */
      .compact .row {
        min-height: 46px;
        padding-top: 1px;
        padding-bottom: 1px;
      }
      .compact .sub {
        display: inline;
        margin-left: 6px;
      }
      .compact .text {
        display: flex;
        align-items: baseline;
        flex-wrap: wrap;
      }
      .compact .who {
        width: 28px;
        height: 28px;
      }
      .compact .row-wrap {
        margin-bottom: 4px;
      }

      /* Shop mode */
      .shop-mode .row {
        min-height: 68px;
        cursor: default;
      }
      .shop-mode .row:hover {
        background: color-mix(in srgb, var(--primary-text-color, #212121) 5%, var(--tr-bg));
      }
      .shop-mode .name {
        font-size: 1.2em;
      }
      .shop-mode .sub {
        font-size: 0.95em;
      }
      .shop-mode .check {
        width: 52px;
        height: 52px;
        --mdc-icon-size: 26px;
      }
      .shop-mode .check::before {
        inset: 6px;
      }
      .shop-mode .section-head {
        font-size: 0.95em;
      }

      /* Loyalty overlay */
      .overlay {
        position: fixed;
        inset: 0;
        z-index: 1200;
        background: #fff;
        color: #000;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 20px;
        padding: 24px;
        animation: tr-fade 0.15s ease-out;
        cursor: pointer;
      }
      .overlay-name {
        font-size: 1.4em;
        font-weight: 600;
      }
      .barcode {
        width: 100%;
        max-width: 640px;
        height: auto;
        max-height: 50vh;
      }
      .barcode.qr {
        width: min(80vw, 60vh, 420px);
      }
      .overlay-number {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 1.3em;
        letter-spacing: 0.08em;
        text-align: center;
        overflow-wrap: anywhere;
      }
      .overlay-number.big {
        font-size: clamp(1.8em, 9vw, 3.2em);
        font-weight: 600;
      }
      .overlay-hint {
        color: #666;
        font-size: 0.9em;
        text-align: center;
      }

      /* Toast */
      .toast {
        position: fixed;
        left: 50%;
        bottom: calc(16px + env(safe-area-inset-bottom, 0px));
        transform: translateX(-50%);
        z-index: 1300;
        display: flex;
        align-items: center;
        gap: 12px;
        width: max-content;
        max-width: calc(100vw - 32px);
        min-height: 48px;
        padding: 6px 6px 6px 20px;
        border-radius: var(--tr-radius);
        background: var(--primary-text-color, #323232);
        color: var(--card-background-color, #fff);
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
        animation: tr-fade 0.15s ease-out;
      }
      .toast span {
        padding-right: 14px;
      }
      .toast.error {
        background: var(--tr-danger);
        color: #fff;
      }
      .toast-action {
        min-height: 40px;
        padding: 0 16px;
        border-radius: var(--tr-radius);
        font-weight: 600;
        color: var(--primary-color);
        background: color-mix(in srgb, var(--card-background-color, #fff) 12%, transparent);
      }
    `,
  ];
}
