import type { Metadata } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import CspDebugScripts from "@/components/CspDebugScripts";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import ClientShell from "./client-shell";
import Providers from "./providers";
import { SEO_SITE_URL } from "./seo";
import "@/index.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/** CSP_DEBUG=true loads Cloudflare test script locally; CSP always allows analytics. */
const cspDebug = process.env.CSP_DEBUG === "true";

export const metadata: Metadata = {
  metadataBase: new URL(SEO_SITE_URL),
  title: "Qiko | AI Digital Worker Platform",
  description:
    "Qiko is an AI digital worker platform to build, launch, and scale custom AI workers for creators and businesses without managing infrastructure.",
  manifest: "/site.webmanifest",
  icons: {
    icon: "/assets/images/qiko-icon.png",
    shortcut: "/assets/images/qiko-icon.png",
    apple: "/assets/images/qiko-icon.png",
  },
  keywords: [
    "AI digital worker platform",
    "custom AI workers",
    "digital workforce",
    "no-code AI worker builder",
    "AI workers for creators and businesses",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const analyticsEndpoint = process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT;
  const analyticsWebsiteId = process.env.NEXT_PUBLIC_ANALYTICS_WEBSITE_ID;

  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <ClientShell>{children}</ClientShell>
        </Providers>
        <GoogleAnalytics />
        {cspDebug ? <CspDebugScripts /> : null}
        {analyticsEndpoint && analyticsWebsiteId ? (
          <Script defer src={`${analyticsEndpoint}/umami`} data-website-id={analyticsWebsiteId} />
        ) : null}
      </body>
    </html>
  );
}
