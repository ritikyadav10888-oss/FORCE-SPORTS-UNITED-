// Public URLs for media in the R2 bucket, served from the custom domain.
//
// This module is imported by client components, so it must never hold R2 access keys:
// anything referenced here ships to every visitor's browser. Album file lists live in
// src/data/*.ts, and uploads are done with `wrangler r2 object put` (Cloudflare login).
const publicUrl = (process.env.NEXT_PUBLIC_R2_PUBLIC_URL || "https://media.forcesportsunited.com").replace(/\/$/, "");

export function r2PublicUrl(key: string) {
  const encodedKey = key.split("/").map((part) => encodeURIComponent(part)).join("/");
  return `${publicUrl}/${encodedKey}`;
}
