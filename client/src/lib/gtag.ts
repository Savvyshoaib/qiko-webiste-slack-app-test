export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackPageView(pathname: string, search = "") {
  if (!GA_ID || typeof window.gtag !== "function") {
    return;
  }

  const page_path = search ? `${pathname}?${search}` : pathname;

  window.gtag("config", GA_ID, {
    page_path,
    page_location: window.location.href,
    page_title: document.title,
  });
}
