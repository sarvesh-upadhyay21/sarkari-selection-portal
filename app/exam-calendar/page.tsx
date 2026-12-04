"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import JobAlertModal from "@/components/JobAlertModal";
import AdBanner from "@/components/AdBanner";

interface CalendarEventItem {
  slug: string;
  title: string;
  boardName: string;
  type: "last-date" | "admit-card" | "exam-date" | "result";
  dateLabel: string;
  dateValue: string;
}

const typeMeta: Record<CalendarEventItem["type"], { label: string; badge: string; icon: string }> = {
  "last-date": { label: "Last Date / Apply", badge: "bg-rose-100 text-rose-800", icon: "fa-hourglass-half" },
  "admit-card": { label: "Admit Card", badge: "bg-orange-100 text-orange-800", icon: "fa-address-card" },
  "exam-date": { label: "Exam Date", badge: "bg-blue-100 text-blue-800", icon: "fa-calendar-day" },
  result: { label: "Result", badge: "bg-emerald-100 text-emerald-800", icon: "fa-trophy" },
};

export default function ExamCalendarPage() {
  const [events, setEvents] = useState<CalendarEventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<"all" | CalendarEventItem["type"]>("all");
  const [search, setSearch] = useState("");
  const [alertOpen, setAlertOpen] = useState(false);

  useEffect(() => {
    fetch("/api/exam-calendar")
      .then((res) => res.json())
      .then((json) => {
        if (json.success && Array.isArray(json.events)) {
          setEvents(json.events);
        }
      })
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return events.filter((ev) => {
      if (filterType !== "all" && ev.type !== filterType) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return (
          ev.title.toLowerCase().includes(q) ||
          ev.dateLabel.toLowerCase().includes(q) ||
          ev.dateValue.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [events, filterType, search]);

  return (
    <div className="space-y-5">
      <section className="rounded-2xl bg-gradient-to-r from-blue-950 via-blue-800 to-blue-700 px-5 py-5 text-white shadow-lg sm:px-7 sm:py-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-0.5 text-[11px] font-black uppercase text-blue-950">
              <i className="fa-regular fa-calendar-days"></i> Exam Calendar
            </span>
            <h1 className="mt-2 text-2xl font-black sm:text-3xl">
              Exam Calendar — Dates, Admit Cards &amp; Results
            </h1>
            <p className="mt-1 max-w-2xl text-xs text-blue-100 sm:text-sm">
              आवेदन की अंतिम तिथि, एडमिट कार्ड, परीक्षा तिथि और रिजल्ट की एक जगह पूरी जानकारी।
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAlertOpen(true)}
            className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xl bg-amber-400 px-4 py-2 text-xs font-black text-blue-950 shadow transition hover:bg-amber-300 sm:text-sm"
          >
            <i className="fa-solid fa-bell"></i> Get Date Reminders
          </button>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "all", label: "All Events" },
                { id: "last-date", label: "Last Dates" },
                { id: "admit-card", label: "Admit Cards" },
                { id: "exam-date", label: "Exam Dates" },
                { id: "result", label: "Results" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterType(tab.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                  filterType === tab.id
                    ? "bg-blue-700 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by exam or date..."
            aria-label="Filter calendar events"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none sm:w-64 sm:text-sm"
          />
        </div>

        {loading ? (
          <div className="space-y-2.5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-16 animate-pulse rounded-xl bg-slate-100"></div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-xl bg-slate-50 p-8 text-center text-sm text-slate-500">
            No calendar events match your filter.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filtered.map((ev, idx) => {
              const meta = typeMeta[ev.type];
              return (
                <div
                  key={`${ev.slug}-${ev.type}-${idx}`}
                  className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-black ${meta.badge}`}>
                        <i className={`fa-solid ${meta.icon}`}></i> {meta.label}
                      </span>
                      <span className="text-[11px] font-bold text-slate-500">{ev.boardName}</span>
                    </div>
                    <Link
                      href={`/post/${ev.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-blue-900 underline decoration-blue-700/70 underline-offset-2 hover:text-blue-600 sm:text-[15px]"
                    >
                      {ev.title}
                    </Link>
                  </div>
                  <div className="shrink-0 rounded-xl bg-slate-50 px-3.5 py-2 text-left ring-1 ring-slate-200 sm:text-right">
                    <div className="text-[10px] font-bold uppercase text-slate-500">{ev.dateLabel}</div>
                    <div className="text-xs font-black text-blue-950 sm:text-sm">{ev.dateValue}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <AdBanner label="Sponsored" />
      <JobAlertModal open={alertOpen} onClose={() => setAlertOpen(false)} />
    </div>
  );
}
