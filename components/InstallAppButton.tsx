"use client";

import { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

function isStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
}

function isIosSafari() {
  const userAgent = window.navigator.userAgent;
  const isIos = /iPad|iPhone|iPod/.test(userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  return isIos && /Safari/.test(userAgent) && !/CriOS|FxiOS|EdgiOS/.test(userAgent);
}

export default function InstallAppButton({ compact = false }: { compact?: boolean }) {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [canInstallOnIos, setCanInstallOnIos] = useState(false);
  const [showIosHelp, setShowIosHelp] = useState(false);
  const [installed, setInstalled] = useState(true);

  useEffect(() => {
    setInstalled(isStandalone());
    setCanInstallOnIos(isIosSafari());

    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setDeferredPrompt(null);
      setInstalled(true);
      setShowIosHelp(false);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (installed || (!deferredPrompt && !canInstallOnIos)) return null;

  const install = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") setInstalled(true);
      setDeferredPrompt(null);
      return;
    }
    setShowIosHelp(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={install}
        className={compact
          ? "inline-flex h-8 items-center gap-1.5 rounded-full bg-amber-400 px-3 text-[11px] font-black text-blue-950 shadow-sm transition hover:bg-amber-300"
          : "inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50/90 px-3 py-2 text-xs font-extrabold text-blue-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-100 hover:shadow-md"}
        aria-label="Install Sarkari Selection app"
      >
        <i className="fa-solid fa-download" aria-hidden="true" />
        <span>Install App</span>
      </button>

      {showIosHelp && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/45 p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="ios-install-title">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 text-slate-800 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="ios-install-title" className="text-base font-black">Install on your iPhone or iPad</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">Tap <strong>Share</strong>, then choose <strong>Add to Home Screen</strong>.</p>
              </div>
              <button type="button" onClick={() => setShowIosHelp(false)} aria-label="Close install instructions" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800">
                <i className="fa-solid fa-xmark" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
