/**
 * Returns the normalized URL when `value` is an absolute http(s) URL,
 * otherwise undefined. Use for anything rendered into an href.
 */
export function safeHttpUrl(value: string | null | undefined): string | undefined {
  if (!value) return undefined;
  try {
    const u = new URL(value.trim());
    return u.protocol === "http:" || u.protocol === "https:" ? u.href : undefined;
  } catch {
    return undefined;
  }
}
