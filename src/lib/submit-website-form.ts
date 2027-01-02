/** Error carrying the message the form API sent back, safe to show to the visitor. */
export class FormSubmitError extends Error {}

export async function submitWebsiteForm({
  localApiPath,
  localInit,
}: {
  localApiPath: string;
  localInit: RequestInit;
  fields?: Record<string, string>;
  file?: { field: string; blob: Blob; filename: string };
}) {
  const res = await fetch(localApiPath, localInit);
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: unknown } | null;
    const message = typeof body?.error === "string" && res.status < 500 ? body.error : "";
    throw new FormSubmitError(message);
  }
}
