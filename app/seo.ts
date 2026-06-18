import type { Metadata } from "next";

const rawSiteUrl = process.env.PUBLIC_SITE_URL?.trim() || "https://www.qiko.ai";
const siteUrl = rawSiteUrl.replace(/\/+$/, "");

// TODO: Replace with a richer branded social preview image (1200x630) when available.
const ogImageUrl = `${siteUrl}/assets/images/qiko-icon.png`;

const withCanonical = (path: string) => (path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`);

export const getPageMetadata = ({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata => {
  const canonical = withCanonical(path);
  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: "Qiko AI digital worker platform",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
};

export const SEO_SITE_URL = siteUrl;
