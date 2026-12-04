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
        className={`mx-auto flex min-h-[72px] w-full max-w-5xl items-center justify-between gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50/80 px-4 py-2.5 text-xs text-slate-500 ${className}`}
        aria-label="AdSense placement ready"
      >
        <span className="inline-flex items-center gap-2 font-bold text-slate-600">
          <i className="fa-solid fa-rectangle-ad text-blue-600"></i>
          Google AdSense Slot Ready ({label})
        </span>
        <span className="hidden text-[11px] text-slate-400 sm:inline">
          Set NEXT_PUBLIC_ADSENSE_ID to activate live ads
        </span>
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
