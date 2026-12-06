import { TrolleyCardEditor } from "./editor";
import { TrolleySettings } from "./settings";
import { STR } from "./strings";
import { TrolleyCard } from "./trolley-card";

const define = (name: string, ctor: CustomElementConstructor) => {
  if (!customElements.get(name)) customElements.define(name, ctor);
};

define("trolley-card", TrolleyCard);
define("trolley-card-editor", TrolleyCardEditor);
define("trolley-settings", TrolleySettings);

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "trolley-card")) {
  window.customCards.push({
    type: "trolley-card",
    name: STR.cardName,
    description: STR.cardDescription,
    preview: true,
  });
}
