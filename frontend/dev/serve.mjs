// Dev server: bundles dev/dev.ts (card + mock hass) and serves dev/ with live rebuilds.
import { context } from "esbuild";
import { fileURLToPath } from "node:url";

const dir = fileURLToPath(new URL(".", import.meta.url));
const port = Number(process.env.PORT ?? 8765);

const ctx = await context({
  entryPoints: [`${dir}dev.ts`],
  bundle: true,
  format: "esm",
  target: "es2022",
  sourcemap: true,
  outdir: `${dir}build`,
  logLevel: "info",
});
await ctx.watch();
const { hosts } = await ctx.serve({ servedir: dir, host: "127.0.0.1", port });
console.log(`Trolley dev page: http://${hosts[0]}:${port}/  (?dark, ?shop=tesco, ?compact, ?editor)`);
