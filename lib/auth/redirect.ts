const REDIRECT_BASE = "https://blueprint.invalid";

/** Accept only same-app relative paths for post-authentication redirects. */
export function safeRedirectPath(value: string | null | undefined, fallback = "/projects"): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return fallback;
  }

  try {
    const destination = new URL(value, REDIRECT_BASE);
    if (destination.origin !== REDIRECT_BASE) return fallback;
    return `${destination.pathname}${destination.search}${destination.hash}`;
  } catch {
    return fallback;
  }
}
