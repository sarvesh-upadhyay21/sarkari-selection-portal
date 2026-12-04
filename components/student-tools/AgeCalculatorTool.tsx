"use client";

import React, { useMemo, useState } from "react";
import { useAppShell } from "@/components/AppShell";

function formatDateInput(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function calculateExactAge(dobStr: string, targetStr: string) {
  if (!dobStr || !targetStr) return null;
  const dob = new Date(`${dobStr}T00:00:00`);
  const target = new Date(`${targetStr}T00:00:00`);
  if (Number.isNaN(dob.getTime()) || Number.isNaN(target.getTime())) return null;
  if (dob > target) {
    return { error: "Date of Birth cannot be after the target date." as const };
  }

  let years = target.getFullYear() - dob.getFullYear();
  let months = target.getMonth() - dob.getMonth();
  let days = target.getDate() - dob.getDate();

  if (days < 0) {
    const prevMonthLastDay = new Date(target.getFullYear(), target.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const diffMs = target.getTime() - dob.getTime();
  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const totalWeeks = Math.floor(totalDays / 7);
  const remainderDays = totalDays % 7;
  const totalMonths = years * 12 + months;
  const totalHours = totalDays * 24;

  // Next birthday relative to target date
  let nextBirthday = new Date(target.getFullYear(), dob.getMonth(), dob.getDate());
  if (nextBirthday <= target) {
    nextBirthday = new Date(target.getFullYear() + 1, dob.getMonth(), dob.getDate());
  }
  const daysUntilBirthday = Math.ceil((nextBirthday.getTime() - target.getTime()) / (1000 * 60 * 60 * 24));
  const birthWeekday = dob.toLocaleDateString("en-IN", { weekday: "long" });

  return {
    error: null,
    years,
    months,
    days,
    totalMonths,
    totalWeeks,
    remainderDays,
    totalDays,
    totalHours,
    daysUntilBirthday,
    birthWeekday,
  };
}

export default function AgeCalculatorTool() {
  const { triggerToast } = useAppShell();
  const todayStr = useMemo(() => formatDateInput(new Date()), []);
  const [dob, setDob] = useState("2001-05-15");
  const [targetDate, setTargetDate] = useState(todayStr);
  const [minAge, setMinAge] = useState("18");
  const [maxAge, setMaxAge] = useState("27");

  const result = useMemo(() => calculateExactAge(dob, targetDate), [dob, targetDate]);

  const eligibility = useMemo(() => {
    if (!result || result.error) return null;
    const min = Number(minAge);
    const max = Number(maxAge);
    if (Number.isNaN(min) || Number.isNaN(max) || min < 0 || max <= 0) return null;
    const exactYears = result.years + result.months / 12 + result.days / 365.25;
    if (result.years < min) {
      return { status: "under" as const, label: `Under-Age (Minimum ${min} yrs required)` };
    }
    if (exactYears > max) {
      return { status: "over" as const, label: `Over-Age (Exceeds ${max} yrs limit)` };
    }
    return { status: "eligible" as const, label: `Eligible (${min}–${max} yrs range)` };
  }, [result, minAge, maxAge]);

  const copySummary = () => {
    if (!result || result.error) return;
    const text = `Age on ${targetDate}: ${result.years} Years, ${result.months} Months, ${result.days} Days (Total ${result.totalDays.toLocaleString()} days)`;
    navigator.clipboard.writeText(text);
    triggerToast("Age summary copied to clipboard!");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-black text-blue-950 sm:text-2xl">Age Calculator (आयु कैलकुलेटर)</h2>
          <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
            जन्मतिथि से वर्ष, महीने, दिन और सरकारी परीक्षा की निर्धारित तिथि (Cutoff Date) पर सटीक आयु निकालें।
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setDob("2001-05-15");
            setTargetDate(todayStr);
          }}
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
        >
          <i className="fa-solid fa-rotate-left"></i> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 lg:col-span-5">
          <div>
            <label htmlFor="age-dob" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700">
              Date of Birth (जन्मतिथि)
            </label>
            <input
              id="age-dob"
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label htmlFor="age-target" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700">
              Age at the Date of (निर्धारित तिथि)
            </label>
            <input
              id="age-target"
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {[
                { label: "Today", value: todayStr },
                { label: "01 Jan 2026", value: "2026-01-01" },
                { label: "01 Jul 2026", value: "2026-07-01" },
                { label: "01 Jan 2027", value: "2027-01-01" },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setTargetDate(preset.value)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                    targetDate === preset.value
                      ? "bg-blue-700 text-white"
                      : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-blue-50"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-blue-100 bg-white p-3.5">
            <div className="mb-2 text-xs font-extrabold text-blue-950">
              <i className="fa-solid fa-shield-check mr-1.5 text-blue-600"></i>Exam Age Limit Checker
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="age-min" className="mb-1 block text-[11px] font-bold text-slate-600">
                  Min Age (Yrs)
                </label>
                <input
                  id="age-min"
                  type="number"
                  min={0}
                  max={100}
                  value={minAge}
                  onChange={(e) => setMinAge(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-bold text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="age-max" className="mb-1 block text-[11px] font-bold text-slate-600">
                  Max Age (Yrs)
                </label>
                <input
                  id="age-max"
                  type="number"
                  min={1}
                  max={100}
                  value={maxAge}
                  onChange={(e) => setMaxAge(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-bold text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          {!result ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">
              Select both Date of Birth and Target Date to calculate exact age.
            </div>
          ) : result.error ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm font-bold text-rose-700">
              <i className="fa-solid fa-triangle-exclamation mr-2"></i>
              {result.error}
            </div>
          ) : (
            <>
              <div className="rounded-2xl bg-gradient-to-r from-blue-900 via-blue-800 to-blue-950 p-5 text-white shadow-lg">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-200">Exact Age Result</span>
                  {eligibility && (
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-black ${
                        eligibility.status === "eligible"
                          ? "bg-emerald-400 text-slate-950"
                          : eligibility.status === "under"
                            ? "bg-amber-300 text-slate-950"
                            : "bg-rose-400 text-slate-950"
                      }`}
                    >
                      {eligibility.label}
                    </span>
                  )}
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="rounded-xl bg-white/10 p-3 text-center backdrop-blur-sm">
                    <div className="text-2xl font-black text-amber-300 sm:text-4xl">{result.years}</div>
                    <div className="mt-1 text-xs font-bold uppercase text-blue-100">Years (वर्ष)</div>
                  </div>
                  <div className="rounded-xl bg-white/10 p-3 text-center backdrop-blur-sm">
                    <div className="text-2xl font-black text-white sm:text-4xl">{result.months}</div>
                    <div className="mt-1 text-xs font-bold uppercase text-blue-100">Months (माह)</div>
                  </div>
                  <div className="rounded-xl bg-white/10 p-3 text-center backdrop-blur-sm">
                    <div className="text-2xl font-black text-emerald-300 sm:text-4xl">{result.days}</div>
                    <div className="mt-1 text-xs font-bold uppercase text-blue-100">Days (दिन)</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  { label: "Total Months", value: `${result.totalMonths.toLocaleString()} months` },
                  { label: "Total Weeks", value: `${result.totalWeeks.toLocaleString()}w ${result.remainderDays}d` },
                  { label: "Total Days", value: `${result.totalDays.toLocaleString()} days` },
                  { label: "Total Hours", value: `${result.totalHours.toLocaleString()} hrs` },
                  { label: "Born On", value: result.birthWeekday },
                  { label: "Next Birthday", value: `${result.daysUntilBirthday} days left` },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                    <div className="text-[11px] font-bold uppercase text-slate-500">{stat.label}</div>
                    <div className="mt-1 text-sm font-black text-blue-950 sm:text-base">{stat.value}</div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={copySummary}
                  className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-xs font-extrabold text-white shadow transition hover:bg-blue-800 sm:text-sm"
                >
                  <i className="fa-regular fa-copy"></i> Copy Age Summary
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
