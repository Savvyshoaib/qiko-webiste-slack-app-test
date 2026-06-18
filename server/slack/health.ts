import { config, isOAuthMode, isSocketMode } from "./config";
import { fileInstallationStore } from "./installationStore";

function missingConfigKeys(): string[] {
  const missing: string[] = [];
  if (!config.signingSecret) missing.push("SLACK_SIGNING_SECRET");
  if (!isOAuthMode() && !config.botToken) {
    missing.push("SLACK_CLIENT_ID + SLACK_CLIENT_SECRET (or SLACK_BOT_TOKEN for local dev)");
  }
  return missing;
}

export async function handleHealth(): Promise<Response> {
  const missing = missingConfigKeys();
  let installations = 0;
  try {
    installations = await fileInstallationStore.countInstallations();
  } catch {
    installations = -1;
  }

  return Response.json({
    ok: missing.length === 0,
    configured: missing.length === 0,
    missing,
    socketMode: isSocketMode(),
    mode: isOAuthMode() ? "oauth" : "single-workspace",
    appUrl: config.appUrl,
    installStore: "file",
    installations,
    qikoApi: config.qikoApiBaseUrl
      ? config.qikoApiBaseUrl.replace(/\/api\/avatar\/?$/, "…/api/avatar")
      : "not-set",
  });
}
