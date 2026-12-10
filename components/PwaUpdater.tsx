"use client";

import { useEffect, useRef, useState } from "react";

/** Keeps an installed app on the same version as the latest deployment. */
export default function PwaUpdater() {
  const [updating, setUpdating] = useState(false);
  const updateDetected = useRef(false);
  const reloading = useRef(false);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    const onControllerChange = () => {
      if (!updateDetected.current || reloading.current) return;
      reloading.current = true;
      setUpdating(true);
      window.setTimeout(() => window.location.reload(), 650);
    };

    const observeRegistration = (registration: ServiceWorkerRegistration) => {
      registration.addEventListener("updatefound", () => {
        const worker = registration.installing;
        if (!worker) return;
        worker.addEventListener("statechange", () => {
          if (worker.state === "installed" && navigator.serviceWorker.controller) {
            updateDetected.current = true;
            worker.postMessage({ type: "SKIP_WAITING" });
          }
        });
      });
      registration.update().catch(() => {
        // Offline is expected; the active worker continues serving the app.
      });
    };

    navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);
    navigator.serviceWorker.getRegistration().then((registration) => {
      if (registration) observeRegistration(registration);
    });
    return () => navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
  }, []);

  if (!updating) return null;
  return (
    <div className="fixed bottom-4 left-4 z-[80] rounded-xl border border-emerald-700/30 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xl" role="status">
      <i className="fa-solid fa-rotate mr-2 text-emerald-400" aria-hidden="true" />
      App updated. Refreshing…
    </div>
  );
}
