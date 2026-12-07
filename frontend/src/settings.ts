import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from "lit";
import { canScan, startScan } from "./scanner";
import { STR } from "./strings";
import { baseStyles } from "./styles";
import { BARCODE_FORMATS, type BarcodeFormat, type HomeAssistant, type LoyaltyCard, type Presets, type Shop, type State } from "./types";
import { errorMessage, fireEvent, sectionOrder, withSafeColours } from "./util";

type Tab = "shops" | "sections" | "cards";

interface CardDraft {
  id?: string;
  name: string;
  number: string;
  format: BarcodeFormat;
  shop_id: string | null;
  owner_only: boolean;
}

interface Confirm {
  text: string;
  action: string;
  run: () => void;
}

const DEFAULT_COLOUR = "#607d8b";

export class TrolleySettings extends LitElement {
  static override properties = {
    hass: { attribute: false },
    state: { attribute: false },
    _tab: { state: true },
    _presets: { state: true },
    _expanded: { state: true },
    _customName: { state: true },
    _newSection: { state: true },
    _draft: { state: true },
    _confirm: { state: true },
    _scanning: { state: true },
    _scanError: { state: true },
  };

  declare hass: HomeAssistant | undefined;
  declare state: State;
  declare _tab: Tab;
  declare _presets: Presets | undefined;
  declare _expanded: string | undefined;
  declare _customName: string;
  declare _newSection: string;
  declare _draft: CardDraft | undefined;
  declare _confirm: Confirm | undefined;
  declare _scanning: boolean;
  declare _scanError: string | undefined;

  private _stopScan?: () => void;
  private _presetsRequested = false;

  constructor() {
    super();
    this._tab = "shops";
    this._customName = "";
    this._newSection = "";
    this._scanning = false;
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this._stopScan?.();
  }

  protected override willUpdate(changed: PropertyValues): void {
    if (changed.has("hass") && this.hass && !this._presetsRequested) {
      this._presetsRequested = true;
      this.hass
        .callWS<Presets>({ type: "trolley/presets" })
        .then((p) => (this._presets = { ...p, shops: withSafeColours(p.shops) }))
        .catch((err) => fireEvent(this, "error", err));
    }
  }

  private async _ws<T = unknown>(msg: Record<string, unknown> & { type: string }): Promise<T | undefined> {
    try {
      return await this.hass!.callWS<T>(msg);
    } catch (err) {
      fireEvent(this, "error", err);
      return undefined;
    }
  }

  private _close(): void {
    this._stopScan?.();
    fireEvent(this, "close");
  }

  private _ask(text: string, action: string, run: () => void): void {
    this._confirm = { text, action, run };
  }

  // ---- Shops ------------------------------------------------------------

  private _moveShop(idx: number, delta: number): void {
    const ids = this.state.shops.map((s) => s.id);
    const j = idx + delta;
    if (j < 0 || j >= ids.length) return;
    [ids[idx], ids[j]] = [ids[j], ids[idx]];
    this._ws({ type: "trolley/shop/reorder", shop_ids: ids });
  }

  private _moveSection(shop: Shop, idx: number, delta: number): void {
    const ids = sectionOrder(this.state, shop).map((s) => s.id);
    const j = idx + delta;
    if (j < 0 || j >= ids.length) return;
    [ids[idx], ids[j]] = [ids[j], ids[idx]];
    this._ws({ type: "trolley/shop/update", shop_id: shop.id, section_order: ids });
  }

  private async _addCustomShop(): Promise<void> {
    const name = this._customName.trim();
    if (!name) return;
    this._customName = "";
    await this._ws({ type: "trolley/shop/add", name, icon: "mdi:store", color: DEFAULT_COLOUR });
  }

  private _renderShops(): TemplateResult {
    const shops = this.state.shops;
    const added = new Set(shops.map((s) => s.preset_id).filter(Boolean));
    const presets = (this._presets?.shops ?? []).filter((p) => !added.has(p.id));
    return html`
      ${shops.length === 0 ? html`<p class="muted">${STR.noShops}</p>` : nothing}
      <div class="list">
        ${shops.map((shop, idx) => this._renderShop(shop, idx, shops.length))}
      </div>
      <h3 class="sub-head">${STR.addShop}</h3>
      <div class="label">${STR.addFromPresets}</div>
      <div class="chips">
        ${this._presets && presets.length === 0 ? html`<span class="muted small">${STR.allPresetsAdded}</span>` : nothing}
        ${presets.map(
          (p) => html`<button class="chip" style="--dot:${p.color}" @click=${() => this._ws({ type: "trolley/shop/add", preset_id: p.id })}>
            <span class="dot"></span>${p.name}<ha-icon icon="mdi:plus"></ha-icon>
          </button>`,
        )}
      </div>
      <div class="label">${STR.addCustomShop}</div>
      <form class="inline-add" @submit=${(e: Event) => (e.preventDefault(), this._addCustomShop())}>
        <input class="input" placeholder=${STR.customShopName} aria-label=${STR.customShopName} .value=${this._customName}
          @input=${(e: Event) => (this._customName = (e.target as HTMLInputElement).value)} />
        <button class="icon-btn primary" type="submit" aria-label=${STR.addCustomShop} ?disabled=${!this._customName.trim()}>
          <ha-icon icon="mdi:plus"></ha-icon>
        </button>
      </form>
    `;
  }

  private _renderShop(shop: Shop, idx: number, count: number): TemplateResult {
    const open = this._expanded === shop.id;
    return html`<div class="card-row ${open ? "open" : ""}">
      <div class="row-line">
        <label class="swatch" style="background:${shop.color}" title=${STR.colour}>
          <input type="color" aria-label="${STR.colour}: ${shop.name}" .value=${shop.color || DEFAULT_COLOUR}
            @change=${(e: Event) => this._ws({ type: "trolley/shop/update", shop_id: shop.id, color: (e.target as HTMLInputElement).value })} />
        </label>
        <input class="input flat" aria-label=${STR.name} .value=${shop.name}
          @change=${(e: Event) => {
            const name = (e.target as HTMLInputElement).value.trim();
            if (name && name !== shop.name) this._ws({ type: "trolley/shop/update", shop_id: shop.id, name });
          }} />
        <button class="icon-btn plain" aria-label=${STR.moveUp} ?disabled=${idx === 0} @click=${() => this._moveShop(idx, -1)}>
          <ha-icon icon="mdi:chevron-up"></ha-icon>
        </button>
        <button class="icon-btn plain" aria-label=${STR.moveDown} ?disabled=${idx === count - 1} @click=${() => this._moveShop(idx, 1)}>
          <ha-icon icon="mdi:chevron-down"></ha-icon>
        </button>
      </div>
      <div class="row-actions">
        <button class="pill-btn small" aria-expanded=${open ? "true" : "false"} @click=${() => (this._expanded = open ? undefined : shop.id)}>
          <ha-icon icon="mdi:sort"></ha-icon>${STR.sectionOrder}
        </button>
        <button class="pill-btn small danger" @click=${() =>
          this._ask(STR.removeShopConfirm(shop.name), STR.remove, () => this._ws({ type: "trolley/shop/remove", shop_id: shop.id }))}>
          <ha-icon icon="mdi:trash-can-outline"></ha-icon>${STR.remove}
        </button>
      </div>
      ${open ? this._renderSectionOrder(shop) : nothing}
    </div>`;
  }

  private _renderSectionOrder(shop: Shop): TemplateResult {
    const order = sectionOrder(this.state, shop);
    return html`<div class="order">
      <div class="hint">${STR.sectionOrderHint}</div>
      <ol>
        ${order.map(
          (s, idx) => html`<li>
            <ha-icon icon=${s.icon || "mdi:tag-outline"}></ha-icon>
            <span class="grow">${s.name}</span>
            <button class="icon-btn plain" aria-label="${STR.moveUp}: ${s.name}" ?disabled=${idx === 0} @click=${() => this._moveSection(shop, idx, -1)}>
              <ha-icon icon="mdi:chevron-up"></ha-icon>
            </button>
            <button class="icon-btn plain" aria-label="${STR.moveDown}: ${s.name}" ?disabled=${idx === order.length - 1}
              @click=${() => this._moveSection(shop, idx, 1)}>
              <ha-icon icon="mdi:chevron-down"></ha-icon>
            </button>
          </li>`,
        )}
      </ol>
    </div>`;
  }

  // ---- Sections ---------------------------------------------------------

  private async _addSection(): Promise<void> {
    const name = this._newSection.trim();
    if (!name) return;
    this._newSection = "";
    await this._ws({ type: "trolley/section/add", name });
  }

  private _renderSections(): TemplateResult {
    return html`
      <div class="list">
        ${this.state.sections.map(
          (s) => html`<div class="section-line">
            <ha-icon icon=${s.icon || "mdi:tag-outline"}></ha-icon>
            <input class="input flat" aria-label=${STR.sectionName} .value=${s.name}
              @change=${(e: Event) => {
                const name = (e.target as HTMLInputElement).value.trim();
                if (name && name !== s.name) this._ws({ type: "trolley/section/update", section_id: s.id, name });
              }} />
            ${s.id === "other"
              ? html`<span class="icon-btn plain locked" title=${STR.otherLocked}><ha-icon icon="mdi:lock-outline"></ha-icon></span>`
              : html`<button class="icon-btn plain danger-icon" aria-label="${STR.remove}: ${s.name}" @click=${() =>
                  this._ask(STR.removeSectionConfirm(s.name), STR.remove, () => this._ws({ type: "trolley/section/remove", section_id: s.id }))}>
                  <ha-icon icon="mdi:trash-can-outline"></ha-icon>
                </button>`}
          </div>`,
        )}
      </div>
      <h3 class="sub-head">${STR.addSection}</h3>
      <form class="inline-add" @submit=${(e: Event) => (e.preventDefault(), this._addSection())}>
        <input class="input" placeholder=${STR.sectionName} aria-label=${STR.sectionName} .value=${this._newSection}
          @input=${(e: Event) => (this._newSection = (e.target as HTMLInputElement).value)} />
        <button class="icon-btn primary" type="submit" aria-label=${STR.addSection} ?disabled=${!this._newSection.trim()}>
          <ha-icon icon="mdi:plus"></ha-icon>
        </button>
      </form>
    `;
  }

  // ---- Loyalty cards ----------------------------------------------------

  private _presetFor(shopId: string | null) {
    const shop = this.state.shops.find((s) => s.id === shopId);
    const presetId = shop?.preset_id ?? shop?.id;
    return this._presets?.shops.find((p) => p.id === presetId);
  }

  private _newCard(): void {
    this._draft = { name: "", number: "", format: "ean13", shop_id: null, owner_only: false };
  }

  private _editCard(card: LoyaltyCard): void {
    this._draft = {
      id: card.id,
      name: card.name,
      number: card.number,
      format: card.format,
      shop_id: card.shop_id,
      owner_only: card.owner != null,
    };
  }

  private _setDraft(patch: Partial<CardDraft>): void {
    if (!this._draft) return;
    const next = { ...this._draft, ...patch };
    // Picking a shop pre-fills its scheme's name and format.
    if ("shop_id" in patch && !this._draft.id) {
      const loyalty = this._presetFor(next.shop_id)?.loyalty;
      if (loyalty) {
        if (!next.name.trim()) next.name = loyalty.name;
        next.format = loyalty.format;
      }
    }
    this._draft = next;
  }

  private async _saveCard(): Promise<void> {
    const d = this._draft;
    if (!d || !d.name.trim() || !d.number.trim()) return;
    const fields = {
      name: d.name.trim(),
      number: d.number.trim(),
      format: d.format,
      shop_id: d.shop_id,
      owner_only: d.owner_only,
    };
    const ok = d.id
      ? await this._ws({ type: "trolley/loyalty/update", card_id: d.id, ...fields })
      : await this._ws({ type: "trolley/loyalty/add", ...fields });
    if (ok !== undefined) this._draft = undefined;
  }

  private async _scan(): Promise<void> {
    await this.updateComplete;
    this._scanning = true;
    this._scanError = undefined;
    await this.updateComplete;
    const video = this.renderRoot.querySelector<HTMLVideoElement>("video.scan");
    if (!video) return;
    const { result, stop } = startScan(video);
    this._stopScan = stop;
    try {
      const { number, format } = await result;
      this._setDraft({ number, format });
    } catch (err) {
      if (errorMessage(err) !== "cancelled") this._scanError = STR.scanFailed;
    } finally {
      this._stopScan = undefined;
      this._scanning = false;
    }
  }

  private _renderCards(): TemplateResult {
    if (this._draft) return this._renderCardForm(this._draft);
    const shopName = (id: string | null) => this.state.shops.find((s) => s.id === id)?.name ?? STR.anyShop;
    return html`
      ${this.state.loyalty_cards.length === 0 ? html`<p class="muted">${STR.noCards}</p>` : nothing}
      <div class="list">
        ${this.state.loyalty_cards.map(
          (c) => html`<button class="loyalty-line" @click=${() => this._editCard(c)}>
            <ha-icon icon="mdi:card-account-details-outline"></ha-icon>
            <span class="grow">
              <span class="title">${c.name}</span>
              <span class="meta">${shopName(c.shop_id)} · ${STR.formats[c.format] ?? c.format}</span>
            </span>
            <span class="badge">${c.owner ? STR.privateCard : STR.sharedCard}</span>
            <ha-icon icon="mdi:chevron-right"></ha-icon>
          </button>`,
        )}
      </div>
      <button class="pill-btn primary wide" @click=${this._newCard}><ha-icon icon="mdi:plus"></ha-icon>${STR.addCard}</button>
    `;
  }

  private _renderCardForm(d: CardDraft): TemplateResult {
    const loyalty = this._presetFor(d.shop_id)?.loyalty;
    const original = d.id ? this.state.loyalty_cards.find((c) => c.id === d.id) : undefined;
    return html`<form @submit=${(e: Event) => (e.preventDefault(), this._saveCard())}>
      <h3 class="sub-head">${d.id ? STR.editCard : STR.addCard}</h3>
      <div class="field">
        <label for="c-shop">${STR.shop}</label>
        <select id="c-shop" class="select" @change=${(e: Event) => this._setDraft({ shop_id: (e.target as HTMLSelectElement).value || null })}>
          <option value="" ?selected=${!d.shop_id}>${STR.anyShop}</option>
          ${this.state.shops.map((s) => html`<option value=${s.id} ?selected=${s.id === d.shop_id}>${s.name}</option>`)}
        </select>
        ${loyalty && !loyalty.static ? html`<div class="hint warn">${STR.presetNoStatic(loyalty.name)}</div>` : nothing}
        ${loyalty?.note ? html`<div class="hint">${loyalty.note}</div>` : nothing}
      </div>
      <div class="field">
        <label for="c-name">${STR.cardName_}</label>
        <input id="c-name" class="input" .value=${d.name} @input=${(e: Event) => this._setDraft({ name: (e.target as HTMLInputElement).value })} />
      </div>
      <div class="field">
        <label for="c-number">${STR.cardNumber}</label>
        <div class="inline-add">
          <input id="c-number" class="input mono" inputmode="text" autocomplete="off" .value=${d.number}
            @input=${(e: Event) => this._setDraft({ number: (e.target as HTMLInputElement).value })} />
          ${canScan()
            ? html`<button type="button" class="pill-btn" @click=${this._scanning ? () => this._stopScan?.() : this._scan}>
                <ha-icon icon=${this._scanning ? "mdi:close" : "mdi:barcode-scan"}></ha-icon>${this._scanning ? STR.cancel : STR.scan}
              </button>`
            : nothing}
        </div>
        ${this._scanning
          ? html`<video class="scan" muted playsinline></video>
              <div class="hint">${STR.scanning}</div>`
          : nothing}
        ${this._scanError ? html`<div class="hint warn">${this._scanError}</div>` : nothing}
      </div>
      <div class="field">
        <label for="c-format">${STR.format}</label>
        <select id="c-format" class="select" @change=${(e: Event) => this._setDraft({ format: (e.target as HTMLSelectElement).value as BarcodeFormat })}>
          ${BARCODE_FORMATS.map((f) => html`<option value=${f} ?selected=${f === d.format}>${STR.formats[f]}</option>`)}
        </select>
      </div>
      <div class="switch-row" role="switch" tabindex="0" aria-checked=${d.owner_only ? "true" : "false"}
        @click=${() => this._setDraft({ owner_only: !d.owner_only })}
        @keydown=${(e: KeyboardEvent) => (e.key === " " || e.key === "Enter") && (e.preventDefault(), this._setDraft({ owner_only: !d.owner_only }))}>
        <span>${STR.onlyMe}<br /><span class="hint flush">${STR.onlyMeHint}</span></span>
        <span class="switch ${d.owner_only ? "on" : ""}"></span>
      </div>
      <div class="form-foot">
        ${original
          ? html`<button type="button" class="pill-btn danger" @click=${() =>
              this._ask(STR.removeCardConfirm(original.name), STR.remove, async () => {
                await this._ws({ type: "trolley/loyalty/remove", card_id: original.id });
                this._draft = undefined;
              })}>
              <ha-icon icon="mdi:trash-can-outline"></ha-icon>${STR.delete}
            </button>`
          : nothing}
        <span class="spacer"></span>
        <button type="button" class="pill-btn" @click=${() => {
          this._stopScan?.();
          this._draft = undefined;
        }}>${STR.cancel}</button>
        <button type="submit" class="pill-btn primary" ?disabled=${!d.name.trim() || !d.number.trim()}>${STR.save}</button>
      </div>
    </form>`;
  }

  // ---- Render -------------------------------------------------------------

  protected override render(): TemplateResult {
    const tabs: [Tab, string][] = [
      ["shops", STR.tabShops],
      ["sections", STR.tabSections],
      ["cards", STR.tabCards],
    ];
    return html`<div class="scrim" @click=${(e: Event) => e.target === e.currentTarget && this._close()}>
        <div class="sheet tall" role="dialog" aria-modal="true" aria-label=${STR.settings}>
          <div class="sheet-handle"></div>
          <div class="sheet-head">
            <h2>${STR.settings}</h2>
            <button class="icon-btn plain" aria-label=${STR.close} @click=${this._close}><ha-icon icon="mdi:close"></ha-icon></button>
          </div>
          <div class="segmented" role="tablist">
            ${tabs.map(
              ([id, label]) => html`<button role="tab" aria-selected=${this._tab === id ? "true" : "false"} @click=${() => {
                this._stopScan?.();
                this._tab = id;
              }}>${label}</button>`,
            )}
          </div>
          <div class="sheet-body">
            ${this._tab === "shops" ? this._renderShops() : this._tab === "sections" ? this._renderSections() : this._renderCards()}
          </div>
        </div>
      </div>
      ${this._confirm
        ? html`<div class="confirm-scrim" @click=${(e: Event) => e.target === e.currentTarget && (this._confirm = undefined)}>
            <div class="confirm" role="alertdialog" aria-modal="true">
              <p>${this._confirm.text}</p>
              <div class="actions">
                <button class="pill-btn" @click=${() => (this._confirm = undefined)}>${STR.cancel}</button>
                <button class="pill-btn danger solid" @click=${() => {
                  const c = this._confirm!;
                  this._confirm = undefined;
                  c.run();
                }}>${this._confirm.action}</button>
              </div>
            </div>
          </div>`
        : nothing}`;
  }

  static override styles = [
    baseStyles,
    css`
      .sheet.tall {
        height: 86vh;
        height: 86dvh;
      }
      .sheet-body {
        flex: 1;
      }
      .muted {
        color: var(--tr-text-2);
        margin: 8px 6px 12px;
      }
      .muted.small {
        font-size: 0.9em;
        margin: 0;
      }
      .list {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 12px;
      }
      .sub-head {
        font-size: 1em;
        font-weight: 600;
        margin: 18px 6px 10px;
      }
      .label {
        margin: 6px 0;
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 12px;
      }
      .chip {
        min-height: 40px;
        padding: 0 8px 0 14px;
        border-radius: var(--tr-radius);
        background: var(--tr-fill);
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 0.92em;
        --mdc-icon-size: 18px;
      }
      .chip:hover {
        background: var(--tr-fill-strong);
      }
      .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--dot);
      }
      .inline-add {
        display: flex;
        gap: 8px;
        align-items: center;
      }
      .inline-add .input {
        flex: 1;
        min-width: 0;
      }
      .icon-btn.primary {
        background: var(--tr-accent);
        color: var(--text-primary-color, #fff);
      }
      .card-row {
        border-radius: 24px;
        background: var(--tr-fill);
        padding: 6px;
      }
      .row-line,
      .section-line {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .section-line {
        border-radius: var(--tr-radius);
        background: var(--tr-fill);
        padding: 2px 4px 2px 14px;
        gap: 8px;
      }
      .section-line > ha-icon {
        color: var(--tr-text-2);
      }
      .input.flat {
        flex: 1;
        min-width: 0;
        background: transparent;
        min-height: 44px;
        padding: 0 10px;
      }
      .input.flat:focus {
        background: var(--tr-fill);
      }
      .swatch {
        position: relative;
        width: 36px;
        height: 36px;
        margin: 4px;
        border-radius: 50%;
        flex: none;
        cursor: pointer;
        box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.35);
      }
      .swatch input {
        position: absolute;
        inset: 0;
        opacity: 0;
        width: 100%;
        height: 100%;
        cursor: pointer;
        border: none;
        padding: 0;
      }
      .row-actions {
        display: flex;
        gap: 6px;
        padding: 4px 4px 2px 48px;
        flex-wrap: wrap;
      }
      .pill-btn.small {
        min-height: 40px;
        font-size: 0.88em;
        padding: 0 14px;
        --mdc-icon-size: 18px;
      }
      .order {
        margin: 8px 4px 4px;
      }
      .order .hint {
        padding: 0 6px 6px;
      }
      .order ol {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .order li {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0 4px 0 14px;
        border-radius: var(--tr-radius);
        background: var(--tr-bg);
        --mdc-icon-size: 20px;
      }
      .order li > ha-icon {
        color: var(--tr-text-2);
      }
      .grow {
        flex: 1;
        min-width: 0;
      }
      .locked {
        color: var(--tr-text-2);
        cursor: default;
      }
      .danger-icon {
        color: var(--tr-danger);
      }
      .loyalty-line {
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 60px;
        padding: 6px 12px 6px 18px;
        border-radius: var(--tr-radius);
        background: var(--tr-fill);
        text-align: left;
        width: 100%;
      }
      .loyalty-line:hover {
        background: var(--tr-fill-strong);
      }
      .loyalty-line .grow {
        display: flex;
        flex-direction: column;
      }
      .loyalty-line .title {
        font-weight: 500;
      }
      .loyalty-line .meta {
        font-size: 0.85em;
        color: var(--tr-text-2);
      }
      .badge {
        font-size: 0.75em;
        padding: 4px 10px;
        border-radius: 12px;
        background: var(--tr-accent-fill);
        white-space: nowrap;
      }
      .wide {
        width: 100%;
      }
      .mono {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        letter-spacing: 0.04em;
      }
      video.scan {
        width: 100%;
        max-height: 260px;
        border-radius: 20px;
        background: #000;
        object-fit: cover;
        margin-top: 8px;
      }
      .hint.warn {
        color: var(--warning-color, #e65100);
      }
      .hint.flush {
        padding: 0;
      }
      .form-foot {
        display: flex;
        gap: 8px;
        margin-top: 8px;
      }
      .form-foot .spacer {
        flex: 1;
      }
    `,
  ];
}
