"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

interface AdBannerProps {
  slot?: string;
  format?: "auto" | "horizontal" | "rectangle";
  className?: string;
  label?: string;
}

export default function AdBanner({
  slot = "0000000000",
  format = "auto",
  className = "",
  label = "Advertisement",
}: AdBannerProps) {
  const pathname = usePathname();
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_ID;

  useEffect(() => {
    if (!clientId) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    } catch {
      // Ignore duplicate push errors during client navigation
    }
  }, [pathname, clientId]);

  if (!clientId) {
    return (
      <div
        className={`mx-auto flex min-h-[76px] w-full max-w-5xl flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200/80 bg-gradient-to-r from-blue-50 via-white to-amber-50 px-4 py-3 shadow-sm ${className}`}
        aria-label="Sponsored banner"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-700 to-blue-900 text-white shadow-sm">
            <i className="fa-solid fa-keyboard text-base" aria-hidden="true"></i>
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="rounded bg-amber-200/80 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-900">
                {label}
              </span>
              <span className="truncate text-xs sm:text-sm font-black text-blue-950">
                Crack SSC, RRB &amp; High Court Typing Tests Faster
              </span>
            </div>
            <p className="truncate text-[11px] sm:text-xs font-medium text-slate-600">
              Practice English, Hindi (KrutiDev &amp; Mangal) &amp; Punjabi with real exam timer.
            </p>
          </div>
        </div>
        <a
          href="/typing-test"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-blue-800 hover:bg-blue-900 px-4 py-2 text-xs font-bold text-white shadow-sm transition"
        >
          <span>Start Free Test</span>
          <i className="fa-solid fa-arrow-right text-[10px]" aria-hidden="true"></i>
        </a>
      </div>
    );
  }

  return (
    <div className={`mx-auto w-full max-w-5xl overflow-hidden text-center ${className}`}>
      <span className="mb-1 block text-[10px] font-semibold uppercase tracking-widest text-slate-400">
        {label}
      </span>
      <ins
        key={`${pathname}-${slot}`}
        className="adsbygoogle block min-h-[90px] w-full"
        style={{ display: "block" }}
        data-ad-client={clientId}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
