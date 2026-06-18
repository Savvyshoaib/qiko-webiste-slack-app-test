const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || "https://stage-backend.qiko.ai";

export const getApiUrl = (path: string) => {
  const normalizedBase = apiBaseUrl.replace(/\/+$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}`;
};
