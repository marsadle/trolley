import { LitElement, css, html, type TemplateResult } from "lit";
import { STR } from "./strings";
import { baseStyles } from "./styles";
import type { HassConnection, HomeAssistant, Shop, SubscriptionEvent, TrolleyCardConfig, Unsubscribe } from "./types";
import { fireEvent } from "./util";

export class TrolleyCardEditor extends LitElement {
  static override properties = {
    _config: { state: true },
    _shops: { state: true },
  };

  declare _config: TrolleyCardConfig | undefined;
  declare _shops: Shop[] | undefined;

  private _hass?: HomeAssistant;
  private _conn?: HassConnection;
  private _unsub?: Promise<Unsubscribe | undefined>;

  set hass(hass: HomeAssistant) {
    this._hass = hass;
    if (hass?.connection && hass.connection !== this._conn && this.isConnected) this._subscribe();
  }

  setConfig(config: TrolleyCardConfig): void {
    this._config = config;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (this._hass?.connection) this._subscribe();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    const p = this._unsub;
    this._unsub = undefined;
    this._conn = undefined;
    p?.then((un) => un?.()).catch(() => undefined);
  }

  private _subscribe(): void {
    const conn = this._hass!.connection;
    if (this._unsub && conn === this._conn) return;
    this._unsub?.then((un) => un?.()).catch(() => undefined);
    this._conn = conn;
    this._unsub = conn
      .subscribeMessage<SubscriptionEvent>((msg) => (this._shops = msg?.state?.shops ?? []), { type: "trolley/subscribe" })
      .catch(() => undefined);
  }

  private _update(patch: Partial<TrolleyCardConfig>): void {
    if (!this._config) return;
    this._config = { ...this._config, ...patch };
    fireEvent(this, "config-changed", { config: this._config });
  }

  protected override render(): TemplateResult {
    const cfg = this._config ?? { type: "custom:trolley-card" };
    const shop = cfg.shop ?? "all";
    return html`
      <div class="field">
        <label for="shop">${STR.editorShop}</label>
        <select id="shop" class="select" @change=${(e: Event) => this._update({ shop: (e.target as HTMLSelectElement).value })}>
          <option value="all" ?selected=${shop === "all"}>${STR.all}</option>
          ${(this._shops ?? []).map((s) => html`<option value=${s.id} ?selected=${s.id === shop}>${s.name}</option>`)}
          ${shop !== "all" && this._shops && !this._shops.some((s) => s.id === shop)
            ? html`<option value=${shop} selected>${shop}</option>`
            : ""}
        </select>
        ${this._shops ? "" : html`<div class="hint">${STR.editorNoState}</div>`}
      </div>
      <div class="switch-row" role="switch" tabindex="0" aria-checked=${cfg.compact ? "true" : "false"}
        @click=${() => this._update({ compact: !cfg.compact })}
        @keydown=${(e: KeyboardEvent) => (e.key === " " || e.key === "Enter") && (e.preventDefault(), this._update({ compact: !cfg.compact }))}>
        <span>${STR.editorCompact}</span>
        <span class="switch ${cfg.compact ? "on" : ""}"></span>
      </div>
    `;
  }

  static override styles = [
    baseStyles,
    css`
      :host {
        display: block;
      }
    `,
  ];
}
