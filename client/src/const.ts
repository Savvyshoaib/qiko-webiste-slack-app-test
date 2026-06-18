export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

// Generate login URL at runtime so redirect URI reflects the current origin.
export const getLoginUrl = () => {
  const oauthPortalUrl = process.env.NEXT_PUBLIC_OAUTH_PORTAL_URL?.trim();
  const appId = process.env.NEXT_PUBLIC_APP_ID?.trim();

  if (!oauthPortalUrl || !appId) {
    // Fail quietly in dev/prod and keep app usable when env vars are missing.
    return "/";
  }

  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const normalizedBaseUrl = oauthPortalUrl.replace(/\/+$/, "");
  let url: URL;
  try {
    url = new URL(`${normalizedBaseUrl}/app-auth`);
  } catch {
    return "/";
  }

  url.searchParams.set("appId", appId);
  url.searchParams.set("redirectUri", redirectUri);
  url.searchParams.set("state", state);
  url.searchParams.set("type", "signIn");

  return url.toString();
};
