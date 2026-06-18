const appBaseUrl =
  process.env.NEXT_PUBLIC_APP_BASE_URL?.trim() || "https://app.qiko.ai";

export const getOnboardingUrl = () => {
  const normalizedBaseUrl = appBaseUrl.replace(/\/+$/, "");
  return `${normalizedBaseUrl}/onboarding`;
};

/** Same base as onboarding (`NEXT_PUBLIC_APP_BASE_URL`), path `/login`. */
export const getAppLoginUrl = () => {
  const normalizedBaseUrl = appBaseUrl.replace(/\/+$/, "");
  return `${normalizedBaseUrl}/login`;
};

/** Logged-in users: main app shell (not onboarding). */
export const getDashboardUrl = () => {
  const normalizedBaseUrl = appBaseUrl.replace(/\/+$/, "");
  return `${normalizedBaseUrl}/app`;
};
