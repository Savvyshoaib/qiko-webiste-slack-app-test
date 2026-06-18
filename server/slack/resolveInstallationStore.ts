import type { InstallationStore } from "@slack/bolt";
import { fileInstallationStore } from "./installationStore";

/** File-based installs only — no PostgreSQL in the Next.js app. */
export function resolveInstallationStore(): InstallationStore {
  return fileInstallationStore;
}
