import type { NextConfig } from "next";

/**
 * Deployment tier for client-side logic (cookie names, etc.).
 * Set `NEXT_ENV` in `.env` / CI to `live` or `stage` (see `client/src/lib/cookies.ts`).
 * Exposed to the browser as `NEXT_PUBLIC_NEXT_ENV` because only `NEXT_PUBLIC_*` is inlined there.
 */
const deployTier =
  process.env.NEXT_ENV?.trim() || process.env.NEXT_PUBLIC_NEXT_ENV?.trim() || "live";
const cspConnectSrc =
  process.env.NEXT_PUBLIC_CSP_CONNECT_SRC?.trim() || process.env.NEXT_CSP_CONNECT_SRC?.trim() || "";

const connectSrc = [
  "'self'",
  "https://www.google-analytics.com",
  "https://analytics.google.com",
  "https://region1.google-analytics.com",
  "https://www.googletagmanager.com",
  "https://cloudflareinsights.com",
  ...cspConnectSrc.split(/\s+/).filter(Boolean),
].join(" ");
const scriptSrc = [
  "'self'",
  "'unsafe-inline'",
  "'unsafe-eval'",
  "https://www.googletagmanager.com",
  "https://www.google-analytics.com",
  "https://static.cloudflareinsights.com",
].join(" ");
const contentSecurityPolicy = [
  "default-src 'self'",
  `connect-src ${connectSrc}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  `script-src ${scriptSrc}`,
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
].join("; ");

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_NEXT_ENV: deployTier,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: contentSecurityPolicy,
          },
        ],
      },
    ];
  },
  experimental: {
    typedRoutes: false,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1280, 1536, 1920, 2048],
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
