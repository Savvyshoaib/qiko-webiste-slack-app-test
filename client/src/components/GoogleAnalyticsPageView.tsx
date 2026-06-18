"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { GA_ID, trackPageView } from "@/lib/gtag";

export default function GoogleAnalyticsPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString();

  useEffect(() => {
    if (!GA_ID) {
      return;
    }
    trackPageView(pathname, search);
  }, [pathname, search]);

  return null;
}
