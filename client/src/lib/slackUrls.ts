export function getSlackInstallUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SLACK_INSTALL_URL?.trim();
  if (explicit) return explicit;

  const site = process.env.NEXT_PUBLIC_SITE_URL?.trim()?.replace(/\/$/, "");
  if (site) return `${site}/api/slack/install`;

  return "/api/slack/install";
}

export function getQikoAppUrl(): string {
  return process.env.NEXT_PUBLIC_APP_BASE_URL?.trim() || "https://app.qiko.ai";
}
