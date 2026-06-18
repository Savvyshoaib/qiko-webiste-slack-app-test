const COOKIE_LIVE = "qiko_logged_in";
const COOKIE_STAGE = "stage_logged_in";

/** Resolved at build time from `NEXT_ENV` via `next.config.ts` → `NEXT_PUBLIC_NEXT_ENV`. */
function getDeployTier(): string {
  return (process.env.NEXT_PUBLIC_NEXT_ENV ?? "live").toLowerCase().trim();
}

export function getLoggedInCookieName(): string {
  return getDeployTier() === "stage" ? COOKIE_STAGE : COOKIE_LIVE;
}

/** Read a non-HttpOnly cookie by name in the browser. Returns null if unset or when `document` is unavailable. */
export function readBrowserCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = document.cookie.match(new RegExp(`(?:^|; )${escaped}=([^;]*)`));
  if (!match) return null;
  try {
    return decodeURIComponent(match[1].trim());
  } catch {
    return match[1].trim();
  }
}

export function isQikoLoggedInFromCookie(): boolean {
  return readBrowserCookie(getLoggedInCookieName()) === "1";
}
