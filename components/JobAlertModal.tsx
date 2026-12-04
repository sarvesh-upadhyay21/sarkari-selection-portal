"use client";

import React, { FormEvent, useState } from "react";
import { useAppShell } from "@/components/AppShell";

const ALERT_CATEGORIES = [
  "Latest Jobs",
  "Admit Cards",
  "Results",
  "SSC & Railway",
  "UPSC & State PSC",
  "Teaching & Police",
];

interface JobAlertModalProps {
  open: boolean;
  onClose: () => void;
}

export default function JobAlertModal({ open, onClose }: JobAlertModalProps) {
  const { triggerToast } = useAppShell();
  const [plan, setPlan] = useState<"free" | "annual_100">("free");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [categories, setCategories] = useState<string[]>(["Latest Jobs", "Admit Cards", "Results"]);
  const [enablePush, setEnablePush] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const toggleCategory = (cat: string) => {
    setCategories((prev) =>
      prev.includes(cat) ? (prev.length > 1 ? prev.filter((c) => c !== cat) : prev) : [...prev, cat]
    );
  };

  const requestPushPermission = async () => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      triggerToast("Browser notifications are not supported on this device.");
      return false;
    }
    if (Notification.permission === "granted") return true;
    const perm = await Notification.requestPermission();
    return perm === "granted";
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      let pushGranted = false;
      if (enablePush) {
        pushGranted = await requestPushPermission();
      }

      const res = await fetch("/api/job-alerts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          phone,
          categories,
          plan,
          channels: {
            email: true,
            push: pushGranted,
            sms: plan === "annual_100",
          },
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        triggerToast(json.error || "Please check your details and try again.");
        return;
      }

      try {
        localStorage.setItem(
          "sarkari_job_alert_prefs",
          JSON.stringify({ email, phone, categories, plan, updatedAt: new Date().toISOString() })
        );
      } catch {
        // ignore storage errors
      }

      triggerToast(json.message || "Job Alert Subscription activated!");
      onClose();
    } catch {
      triggerToast("Network error while saving job alerts.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/70 p-4 backdrop-blur-sm">
      <div className="relative my-auto w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close job alert modal"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <i className="fa-solid fa-xmark"></i>
        </button>

        <div className="text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-xl text-blue-700">
            <i className="fa-solid fa-bell"></i>
          </div>
          <h3 className="mt-2 text-xl font-black text-blue-950">Job Alert Subscription</h3>
          <p className="mt-1 text-xs text-slate-600">
            अपनी पसंद की सरकारी भर्ती चुनें और नई Vacancy, Admit Card व Result पर तुरंत अलर्ट पाएं।
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {/* Plan Selector */}
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setPlan("free")}
              className={`rounded-lg py-2 text-xs font-extrabold transition ${
                plan === "free" ? "bg-white text-blue-950 shadow" : "text-slate-600"
              }`}
            >
              Free (Email + Push)
            </button>
            <button
              type="button"
              onClick={() => setPlan("annual_100")}
              className={`rounded-lg py-2 text-xs font-extrabold transition ${
                plan === "annual_100" ? "bg-amber-400 text-blue-950 shadow" : "text-slate-600"
              }`}
            >
              ₹100/Year (SMS + Mail)
            </button>
          </div>

          {plan === "annual_100" && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
              <strong>₹100 / Year Priority Alert Pass:</strong> Instant SMS/WhatsApp + Email alerts for every new vacancy, last-date reminder &amp; admit card.
            </div>
          )}

          {/* Category Preferences */}
          <div>
            <span className="mb-1.5 block text-xs font-extrabold uppercase text-slate-700">
              Select Job Categories
            </span>
            <div className="flex flex-wrap gap-1.5">
              {ALERT_CATEGORIES.map((cat) => {
                const active = categories.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                      active
                        ? "bg-blue-700 text-white shadow-sm"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {active && <i className="fa-solid fa-check mr-1 text-[10px]"></i>}
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label htmlFor="alert-email" className="mb-1 block text-xs font-bold uppercase text-slate-700">
                Email Address
              </label>
              <input
                id="alert-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>

            {plan === "annual_100" && (
              <div>
                <label htmlFor="alert-phone" className="mb-1 block text-xs font-bold uppercase text-slate-700">
                  Mobile Number (For SMS / WhatsApp Alerts)
                </label>
                <input
                  id="alert-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>
            )}

            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={enablePush}
                onChange={(e) => setEnablePush(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-600"
              />
              Enable Browser Push Notifications for Instant Alerts
            </label>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-gradient-to-r from-blue-700 to-blue-900 py-3 text-sm font-black text-white shadow-md transition hover:brightness-110 disabled:opacity-60"
          >
            {submitting
              ? "Saving Preferences..."
              : plan === "annual_100"
                ? "Subscribe to ₹100/Year SMS + Mail Alerts"
                : "Activate Free Job Alerts"}
          </button>
        </form>
      </div>
    </div>
  );
}
