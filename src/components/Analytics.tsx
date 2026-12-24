"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { SITE_CONFIG } from "@/lib/siteConfig";

interface GoatCounterApi {
  count: (opts: {
    path?: string;
    title?: string;
    event?: boolean;
    referrer?: string;
  }) => void;
}

declare global {
  interface Window {
    goatcounter?: GoatCounterApi;
  }
}

export function trackEvent(path: string, title?: string): void {
  if (typeof window === "undefined") return;
  try {
    window.goatcounter?.count({
      path,
      title: title ?? path,
      event: true,
    });
  } catch {
    // Analytics must never interrupt reading.
  }
}

export default function Analytics() {
  const pathname = usePathname();
  const lastTrackedRef = useRef<string | null>(null);
  const code = SITE_CONFIG.goatCounterCode;

  useEffect(() => {
    if (!pathname) return;
    if (lastTrackedRef.current === pathname) return;

    let attempts = 0;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const trySend = () => {
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        lastTrackedRef.current = pathname;
        window.goatcounter.count({
          path: pathname,
          title: document.title,
        });
        return;
      }
      attempts += 1;
      if (attempts < 20) {
        timer = setTimeout(trySend, 250);
      }
    };

    trySend();
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [pathname]);

  if (!code) return null;

  return (
    <Script
      src="https://gc.zgo.at/count.js"
      data-goatcounter={`https://${code}.goatcounter.com/count`}
      data-goatcounter-settings='{"no_onload":true}'
      strategy="afterInteractive"
    />
  );
}
