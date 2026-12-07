// worker-mailer imports the Workers-only module "cloudflare:sockets".
// Turbopack compiles that to `require("cloudflare:sockets")`, which OpenNext's
// esbuild step cannot resolve, and the Workers runtime has no `require` for it.
//
// Two passes:
//   node tools/fix-cf-sockets.mjs --next  (after `next build`, before OpenNext bundles)
//     rewrites the require in .next/server and .next/standalone to read `globalThis.__cloudflareSockets`.
//   node tools/fix-cf-sockets.mjs         (after OpenNext, before `wrangler deploy`)
//     adds a real ESM import of "cloudflare:sockets" to the server bundle and sets
//     that global, so Wrangler resolves it as a Workers built-in.
import { readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const REQUIRE_RE = /require\(["']cloudflare:sockets["']\)/g;
const GLOBAL_REF = "globalThis.__cloudflareSockets";
const IMPORT_LINE = `import * as __cloudflareSockets from "cloudflare:sockets";`;

function* jsFiles(dir) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* jsFiles(full);
    else if (/\.(c|m)?js$/.test(entry.name)) yield full;
  }
}

if (process.argv.includes("--next")) {
  let patched = 0;
  // OpenNext copies the traced standalone output, so patch it as well as .next/server.
  const dirs = [".next/server", ".next/standalone/.next/server"];
  for (const file of dirs.flatMap((dir) => [...jsFiles(dir)])) {
    const code = readFileSync(file, "utf8");
    if (!code.includes("cloudflare:sockets") || !code.match(REQUIRE_RE)) continue;
    writeFileSync(file, code.replace(REQUIRE_RE, GLOBAL_REF));
    console.log(`Patched ${file} for cloudflare:sockets`);
    patched++;
  }
  if (patched === 0) console.log("No cloudflare:sockets require found in .next/server");
} else {
  const files = [
    ".open-next/server-functions/default/handler.mjs",
    ".open-next/worker.js",
  ];

  for (const file of files) {
    if (!existsSync(file)) continue;
    let code = readFileSync(file, "utf8");
    if (!code.includes("cloudflare:sockets") && !code.includes(GLOBAL_REF)) continue;

    if (!code.includes(IMPORT_LINE)) {
      code = `${IMPORT_LINE}
${GLOBAL_REF} = __cloudflareSockets;
${code}`;
    }

    code = code.replace(REQUIRE_RE, GLOBAL_REF);
    writeFileSync(file, code);
    console.log(`Patched ${file} for cloudflare:sockets`);
  }
}
