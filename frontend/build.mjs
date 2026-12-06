// Production build: bundles the card into the integration's frontend folder.
import { build } from "esbuild";
import { fileURLToPath } from "node:url";

const shim = fileURLToPath(new URL("./src/jsbarcode-formats.cjs", import.meta.url));

/** Drop JsBarcode formats Trolley never uses (ITF, MSI, pharmacode, codabar, CODE93…). */
const trimJsBarcode = {
  name: "trim-jsbarcode",
  setup(b) {
    b.onResolve({ filter: /^\.\/barcodes\/?$/ }, (args) =>
      /jsbarcode[\\/]bin[\\/]JsBarcode\.js$/.test(args.importer) ? { path: shim } : undefined,
    );
  },
};

await build({
  entryPoints: ["src/index.ts"],
  bundle: true,
  format: "esm",
  minify: true,
  target: "es2022",
  legalComments: "none",
  outfile: "../custom_components/trolley/frontend/trolley-card.js",
  plugins: [trimJsBarcode],
  logLevel: "info",
});
