"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  EXAM_HISTORY_KEY,
  ExamCategory,
  ExamHistoryItem,
  ExamPattern,
  examPatterns,
  formatTime,
} from "@/lib/typingData";

const categories: Array<{ key: ExamCategory; label: string }> = [
  { key: "all", label: "All exams" },
  { key: "central", label: "Central government" },
  { key: "railway", label: "Railway / RRB" },
  { key: "court", label: "High courts" },
  { key: "state", label: "State government" },
  { key: "institute", label: "Government institutes" },
  { key: "police", label: "Police" },
];

const categoryLabels: Record<ExamPattern["category"], string> = {
  central: "Central Government",
  railway: "Railway / RRB",
  court: "Courts",
  state: "State Government",
  institute: "Government Institutes",
  police: "Police",
};

export default function ExamModeView() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ExamCategory>("all");
  const [history, setHistory] = useState<ExamHistoryItem[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(EXAM_HISTORY_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) setHistory(parsed);
      }
    } catch {
      // Ignore unavailable or malformed local history.
    }
  }, []);

  const filteredPatterns = useMemo(() => {
    const query = search.trim().toLowerCase();
    return examPatterns.filter((pattern) => {
      const matchesCategory = category === "all" || pattern.category === category;
      const searchable = [
        pattern.name,
        pattern.note,
        pattern.speed,
        pattern.language,
        pattern.font,
        categoryLabels[pattern.category],
      ].join(" ").toLowerCase();
      return matchesCategory && (!query || searchable.includes(query));
    });
  }, [category, search]);

  const clearHistory = () => {
    if (!window.confirm("Clear all saved typing test history?")) return;
    setHistory([]);
    try {
      localStorage.removeItem(EXAM_HISTORY_KEY);
    } catch {
      // Keep the current page usable when storage is unavailable.
    }
  };

  const uniqueExamBodies = new Set(examPatterns.map((pattern) => pattern.name.split(/[–-]/)[0].trim())).size;

  return (
    <div className="space-y-6 sm:space-y-8">
      <section className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white shadow-xl overflow-hidden">
        <div className="px-5 py-7 sm:px-8 sm:py-10 lg:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold text-blue-100">
                <i className="fa-solid fa-keyboard" aria-hidden="true"></i>
                Government exam practice
              </span>
              <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
                Sarkari Selection Exam Typing Tests
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-blue-100 sm:text-base">
                Find typing and computer skill-test patterns for central, railway, court, state, institute, and police recruitments. Choose a pattern to begin a timed practice test.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:min-w-[280px]">
              <div className="rounded-xl border border-white/15 bg-white/10 p-3">
                <div className="text-2xl font-black">{examPatterns.length}</div>
                <div className="text-xs font-semibold text-blue-100">Practice patterns</div>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 p-3">
                <div className="text-2xl font-black">{uniqueExamBodies}</div>
                <div className="text-xs font-semibold text-blue-100">Exam bodies / groups</div>
              </div>
            </div>
          </div>
          <p className="mt-6 rounded-lg border border-amber-200/30 bg-amber-300/10 px-3 py-2 text-xs leading-relaxed text-amber-100 sm:text-sm">
            Practice patterns are for preparation. Timings, speed requirements, language, and fonts can change by post and notification; check the current official recruitment notice.
          </p>
        </div>
      </section>

      <div className="space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5" aria-label="Search and filter typing tests">
          <label htmlFor="exam-pattern-search" className="sr-only">Search exam typing patterns</label>
          <div className="relative">
            <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true"></i>
            <input
              id="exam-pattern-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search SSC, RRB, High Court, Hindi typing, WPM..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pl-11 pr-10 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
            {search && (
              <button type="button" onClick={() => setSearch("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700">
                <i className="fa-solid fa-xmark" aria-hidden="true"></i>
              </button>
            )}
          </div>
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Filter by exam category">
            {categories.map((item) => {
              const count = item.key === "all" ? examPatterns.length : examPatterns.filter((pattern) => pattern.category === item.key).length;
              const selected = category === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setCategory(item.key)}
                  aria-pressed={selected}
                  className={"inline-flex min-h-9 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold transition sm:text-sm " + (selected ? "border-blue-900 bg-blue-900 text-white shadow-sm" : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50")}
                >
                  {item.label}
                  <span className={"rounded-full px-1.5 py-0.5 text-[10px] " + (selected ? "bg-white/15 text-white" : "bg-slate-100 text-slate-600")}>{count}</span>
                </button>
              );
            })}
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-black text-slate-900 sm:text-xl">Available typing tests</h2>
          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-900">
            Showing {filteredPatterns.length} of {examPatterns.length}
          </span>
        </div>

        {filteredPatterns.length > 0 ? (
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-label="Government exam typing test patterns">
            {filteredPatterns.map((pattern) => (
              <article key={pattern.id} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md">
                <div className="h-1 bg-gradient-to-r from-blue-700 via-sky-500 to-amber-400"></div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-lg text-blue-800">
                      <i className={"fa-solid " + pattern.icon} aria-hidden="true"></i>
                    </span>
                    <div className="flex flex-wrap justify-end gap-1.5">
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-700">{categoryLabels[pattern.category]}</span>
                      <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold text-amber-900">{pattern.duration} min</span>
                    </div>
                  </div>

                  <h3 className="mt-4 text-base font-black leading-snug text-slate-950">{pattern.name}</h3>
                  <p className="mt-1 min-h-10 text-xs leading-relaxed text-slate-500">{pattern.note}</p>

                  <dl className="mt-4 space-y-2 rounded-xl bg-slate-50 p-3 text-xs">
                    <div className="flex items-start justify-between gap-3">
                      <dt className="shrink-0 font-semibold text-slate-500">Speed / standard</dt>
                      <dd className="text-right font-bold text-slate-800">{pattern.speed}</dd>
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <dt className="shrink-0 font-semibold text-slate-500">Language</dt>
                      <dd className="text-right font-bold text-slate-800">{pattern.language}</dd>
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <dt className="shrink-0 font-semibold text-slate-500">Font / mode</dt>
                      <dd className="text-right font-bold text-slate-800">{pattern.font}</dd>
                    </div>
                  </dl>

                  <div className="mt-auto flex flex-col gap-2 pt-4">
                    <Link
                      href={"/typing-test?exam=" + pattern.id}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-800 px-4 py-2.5 text-sm font-black text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
                    >
                      <i className="fa-solid fa-play text-xs" aria-hidden="true"></i>
                      Start practice test
                    </Link>
                    <a
                      href={pattern.defaultOfficialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 py-1 text-xs font-bold text-slate-600 hover:text-blue-800"
                    >
                      Verify with official notice
                      <i className="fa-solid fa-arrow-up-right-from-square text-[9px]" aria-hidden="true"></i>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </section>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <i className="fa-solid fa-magnifying-glass text-2xl text-slate-300" aria-hidden="true"></i>
            <p className="mt-3 font-bold text-slate-700">No exam patterns match those filters.</p>
            <button type="button" onClick={() => { setCategory("all"); setSearch(""); }} className="mt-3 text-sm font-bold text-blue-800 underline underline-offset-2">Clear filters</button>
          </div>
        )}

        {history.length > 0 && (
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3 sm:px-5">
              <h2 className="flex items-center gap-2 text-sm font-black text-slate-800">
                <i className="fa-solid fa-clock-rotate-left text-blue-700" aria-hidden="true"></i>
                Recent practice attempts ({history.length})
              </h2>
              <button type="button" onClick={clearHistory} className="rounded-lg px-2 py-1 text-xs font-bold text-red-700 hover:bg-red-50">Clear history</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left text-xs">
                <thead className="bg-slate-100 text-[10px] uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Exam</th>
                    <th className="px-4 py-3">Net speed</th>
                    <th className="px-4 py-3">Accuracy</th>
                    <th className="px-4 py-3">Time</th>
                    <th className="px-4 py-3">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {history.slice(0, 8).map((attempt) => (
                    <tr key={attempt.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-bold text-slate-800">{attempt.examName}</td>
                      <td className="px-4 py-3 font-black text-blue-800">{attempt.netWpm} WPM</td>
                      <td className="px-4 py-3 font-semibold text-slate-700">{attempt.accuracy}%</td>
                      <td className="px-4 py-3 text-slate-600">{formatTime(attempt.duration)}</td>
                      <td className="px-4 py-3">
                        <span className={"rounded-full px-2 py-1 text-[10px] font-black " + (attempt.status === "QUALIFIED" ? "bg-emerald-100 text-emerald-800" : attempt.status === "NOT QUALIFIED" ? "bg-red-100 text-red-800" : "bg-amber-100 text-amber-800")}>
                          {attempt.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
