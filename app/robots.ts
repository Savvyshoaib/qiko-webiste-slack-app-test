import type { MetadataRoute } from "next";
import { SEO_SITE_URL } from "./seo";

const appBaseUrl = process.env.NEXT_PUBLIC_APP_BASE_URL?.trim() || "";
const isStaging = /(^|\.)stage[-.]?.*qiko\.ai/.test(appBaseUrl) || appBaseUrl.includes("stage");

export default function robots(): MetadataRoute.Robots {
  if (isStaging) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
      sitemap: `${SEO_SITE_URL}/sitemap.xml`,
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SEO_SITE_URL}/sitemap.xml`,
  };
}
