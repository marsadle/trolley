import JsBarcode from "jsbarcode";
import qrcode from "qrcode-generator";
import type { BarcodeFormat } from "./types";

const JSBARCODE_FORMAT: Partial<Record<BarcodeFormat, string>> = {
  code128: "CODE128",
  ean13: "EAN13",
  ean8: "EAN8",
  upca: "UPC",
  code39: "CODE39",
};

/** Formats we can actually draw (aztec shows the number only). */
export function isDrawable(format: BarcodeFormat): boolean {
  return format === "qr" || format in JSBARCODE_FORMAT;
}

/**
 * Render a barcode into the given <svg>. Returns false if the number is not
 * valid for the format (the caller then shows the number on its own).
 */
export function renderBarcode(svg: SVGSVGElement, number: string, format: BarcodeFormat): boolean {
  while (svg.firstChild) svg.removeChild(svg.firstChild);
  svg.removeAttribute("viewBox");
  if (format === "qr") return renderQr(svg, number);
  const jsFormat = JSBARCODE_FORMAT[format];
  if (!jsFormat) return false;
  let valid = true;
  try {
    JsBarcode(svg, number.replace(/\s+/g, ""), {
      format: jsFormat,
      displayValue: false, // the overlay prints the number underneath
      background: "#ffffff",
      lineColor: "#000000",
      width: 3,
      height: 140,
      margin: 16,
      fontSize: 22,
      valid: (v: boolean) => {
        valid = v;
      },
    });
  } catch {
    valid = false;
  }
  if (valid) {
    // Make it scale to the container width.
    const w = svg.getAttribute("width");
    const h = svg.getAttribute("height");
    if (w && h) {
      svg.setAttribute("viewBox", `0 0 ${parseFloat(w)} ${parseFloat(h)}`);
      svg.removeAttribute("width");
      svg.removeAttribute("height");
      svg.style.removeProperty("transform");
    }
  }
  return valid;
}

function renderQr(svg: SVGSVGElement, number: string): boolean {
  try {
    const qr = qrcode(0, "M");
    qr.addData(number);
    qr.make();
    const count = qr.getModuleCount();
    const margin = 4;
    const size = count + margin * 2;
    svg.setAttribute("viewBox", `0 0 ${size} ${size}`);
    svg.setAttribute("shape-rendering", "crispEdges");
    const ns = "http://www.w3.org/2000/svg";
    const bg = document.createElementNS(ns, "rect");
    bg.setAttribute("width", String(size));
    bg.setAttribute("height", String(size));
    bg.setAttribute("fill", "#ffffff");
    svg.appendChild(bg);
    let d = "";
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qr.isDark(r, c)) d += `M${c + margin} ${r + margin}h1v1h-1z`;
      }
    }
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", d);
    path.setAttribute("fill", "#000000");
    svg.appendChild(path);
    return true;
  } catch {
    return false;
  }
}
