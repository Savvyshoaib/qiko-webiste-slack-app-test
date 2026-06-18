import Script from "next/script";

/**
 * Loads third-party scripts that only appear on the live domain (e.g. Cloudflare Insights).
 * Loaded when CSP_DEBUG=true to simulate Cloudflare Insights on localhost.
 */
export default function CspDebugScripts() {
  return (
    <Script
      defer
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon='{"token": "csp-debug"}'
      strategy="afterInteractive"
    />
  );
}
