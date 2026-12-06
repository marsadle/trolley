// Dev harness: stub HA's <ha-icon>/<ha-card>, mount the card against the mock.
import * as mdi from "@mdi/js";
import "../src/index";
import { createMockHass } from "./mock-hass";

const icons = mdi as unknown as Record<string, string>;

class HaIcon extends HTMLElement {
  static observedAttributes = ["icon"];
  private _icon = "";
  set icon(v: string) {
    this._icon = v;
    this.draw();
  }
  get icon() {
    return this._icon;
  }
  attributeChangedCallback(_n: string, _o: string, v: string) {
    this.icon = v;
  }
  connectedCallback() {
    this.draw();
  }
  private draw() {
    const name = (this._icon || this.getAttribute("icon") || "").replace(/^mdi:/, "");
    const key = "mdi" + name.split("-").map((p) => p[0]?.toUpperCase() + p.slice(1)).join("");
    const path = icons[key] ?? icons.mdiHelpCircleOutline;
    const root = this.shadowRoot ?? this.attachShadow({ mode: "open" });
    root.innerHTML = `<style>:host{display:inline-flex;align-items:center;justify-content:center;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);flex:none}svg{width:100%;height:100%;fill:currentColor}</style><svg viewBox="0 0 24 24"><path d="${path}"/></svg>`;
  }
}
customElements.define("ha-icon", HaIcon);

class HaCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = `<style>:host{display:block;background:var(--card-background-color);border-radius:var(--ha-card-border-radius,12px);box-shadow:var(--ha-card-box-shadow,none);border:1px solid var(--divider-color)}</style><slot></slot>`;
  }
}
customElements.define("ha-card", HaCard);

const hass = createMockHass();
const params = new URLSearchParams(location.search);
if (params.has("dark")) document.documentElement.classList.add("dark");

const card = document.createElement("trolley-card") as HTMLElement & {
  setConfig(c: unknown): void;
  hass: unknown;
};
card.setConfig({ type: "custom:trolley-card", shop: params.get("shop") ?? "all", compact: params.has("compact") });
card.hass = hass;
document.getElementById("root")!.appendChild(card);

if (params.has("editor")) {
  const editor = document.createElement("trolley-card-editor") as HTMLElement & { setConfig(c: unknown): void; hass: unknown };
  editor.setConfig({ type: "custom:trolley-card", shop: "all" });
  editor.hass = hass;
  editor.addEventListener("config-changed", (e) => console.log("config-changed", (e as CustomEvent).detail));
  document.getElementById("root")!.appendChild(editor);
}
