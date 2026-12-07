import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default {
  ...defineCloudflareConfig(),
  // Call Next directly so OpenNext never recurses into `npm run build`.
  // Then rewrite worker-mailer's `require("cloudflare:sockets")` before OpenNext bundles.
  buildCommand: "npx next build && node tools/fix-cf-sockets.mjs --next",
};
