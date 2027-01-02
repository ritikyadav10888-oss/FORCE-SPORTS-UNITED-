// Spam protection shared by the contact, quote and careers APIs:
// a hidden honeypot field, a per-IP rate limit (Workers Rate Limiting binding
// FORM_RATE_LIMITER in wrangler.jsonc) and Cloudflare Turnstile verification.
import { NextResponse } from "next/server";

type RateLimiter = { limit(options: { key: string }): Promise<{ success: boolean }> };

// Name of the hidden field that people never see or fill in, but form-filling bots do.
export const HONEYPOT_FIELD = "company_website";

const MAX_FIELD_LENGTH = 5000;

async function workerEnv(): Promise<Record<string, unknown>> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    return env as unknown as Record<string, unknown>;
  } catch {
    return {};
  }
}

function clientIp(req: Request) {
  return (
    req.headers.get("cf-connecting-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unknown"
  );
}

async function verifyTurnstile(secret: string, token: string, ip: string) {
  const body = new FormData();
  body.append("secret", secret);
  body.append("response", token);
  if (ip !== "unknown") body.append("remoteip", ip);
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
    const out = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (!out.success) console.warn("Turnstile rejected a form submission:", out["error-codes"]);
    return out.success === true;
  } catch (error) {
    console.error("Turnstile verification failed:", error);
    return false;
  }
}

/**
 * Checks a form submission before it is emailed.
 * Returns a response to send back right away, or null when the submission may go through.
 * A filled honeypot gets a fake success so bots do not learn they were caught.
 */
export async function guardForm(
  req: Request,
  form: "contact" | "quote" | "careers",
  input: { turnstileToken: unknown; honeypot: unknown; fields: unknown[] },
): Promise<NextResponse | null> {
  if (typeof input.honeypot === "string" && input.honeypot.trim() !== "") {
    return NextResponse.json({ success: true });
  }

  if (input.fields.some((value) => typeof value === "string" && value.length > MAX_FIELD_LENGTH)) {
    return NextResponse.json({ error: "One of the fields is too long." }, { status: 400 });
  }

  const env = await workerEnv();
  const ip = clientIp(req);

  const limiter = env.FORM_RATE_LIMITER as RateLimiter | undefined;
  if (limiter) {
    const { success } = await limiter.limit({ key: `${form}:${ip}` });
    if (!success) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a minute and try again." },
        { status: 429 },
      );
    }
  }

  const secret = (env.TURNSTILE_SECRET_KEY as string | undefined) || process.env.TURNSTILE_SECRET_KEY;
  if (secret) {
    const token = typeof input.turnstileToken === "string" ? input.turnstileToken : "";
    if (!token || !(await verifyTurnstile(secret, token, ip))) {
      return NextResponse.json(
        { error: "The security check failed. Please refresh the page and try again." },
        { status: 403 },
      );
    }
  } else if (process.env.NODE_ENV === "production") {
    console.warn("TURNSTILE_SECRET_KEY is not set: form CAPTCHA is not being checked.");
  }

  return null;
}
