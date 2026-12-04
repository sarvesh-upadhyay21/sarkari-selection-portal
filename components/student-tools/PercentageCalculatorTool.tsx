"use client";

import React, { useMemo, useState } from "react";
import { useAppShell } from "@/components/AppShell";

type CalcMode = "marks-to-pct" | "pct-to-marks" | "quick-pct";

interface SubjectRow {
  id: number;
  name: string;
  obtained: string;
  total: string;
}

function getGradeInfo(pct: number) {
  if (pct >= 75) return { division: "Distinction / First Division", badge: "bg-emerald-100 text-emerald-800", grade: "A+" };
  if (pct >= 60) return { division: "First Division (प्रथम श्रेणी)", badge: "bg-blue-100 text-blue-800", grade: "A" };
  if (pct >= 45) return { division: "Second Division (द्वितीय श्रेणी)", badge: "bg-amber-100 text-amber-800", grade: "B" };
  if (pct >= 33) return { division: "Third Division (तृतीय श्रेणी)", badge: "bg-orange-100 text-orange-800", grade: "C" };
  return { division: "Needs Improvement", badge: "bg-rose-100 text-rose-800", grade: "F" };
}

export default function PercentageCalculatorTool() {
  const { triggerToast } = useAppShell();
  const [mode, setMode] = useState<CalcMode>("marks-to-pct");

  // Direct marks mode
  const [obtainedMarks, setObtainedMarks] = useState("425");
  const [totalMarks, setTotalMarks] = useState("500");
  const [useSubjectTable, setUseSubjectTable] = useState(false);
  const [subjects, setSubjects] = useState<SubjectRow[]>([
    { id: 1, name: "Hindi", obtained: "86", total: "100" },
    { id: 2, name: "English", obtained: "82", total: "100" },
    { id: 3, name: "Mathematics", obtained: "91", total: "100" },
    { id: 4, name: "Science", obtained: "84", total: "100" },
    { id: 5, name: "Social Science", obtained: "82", total: "100" },
  ]);

  // Percentage to marks mode
  const [targetPct, setTargetPct] = useState("78.5");
  const [maxMarksForPct, setMaxMarksForPct] = useState("600");

  // Quick percentage helper
  const [quickPct, setQuickPct] = useState("15");
  const [quickBase, setQuickBase] = useState("1200");

  const activeTotals = useMemo(() => {
    if (!useSubjectTable) {
      return {
        obtained: Number(obtainedMarks) || 0,
        total: Number(totalMarks) || 0,
      };
    }
    return subjects.reduce(
      (acc, row) => ({
        obtained: acc.obtained + (Number(row.obtained) || 0),
        total: acc.total + (Number(row.total) || 0),
      }),
      { obtained: 0, total: 0 }
    );
  }, [useSubjectTable, obtainedMarks, totalMarks, subjects]);

  const marksPercentage = useMemo(() => {
    if (activeTotals.total <= 0) return null;
    const pct = (activeTotals.obtained / activeTotals.total) * 100;
    return Number.isFinite(pct) ? pct : null;
  }, [activeTotals]);

  const convertedMarks = useMemo(() => {
    const pct = Number(targetPct);
    const max = Number(maxMarksForPct);
    if (Number.isNaN(pct) || Number.isNaN(max) || max <= 0) return null;
    return (pct * max) / 100;
  }, [targetPct, maxMarksForPct]);

  const quickValue = useMemo(() => {
    const p = Number(quickPct);
    const b = Number(quickBase);
    if (Number.isNaN(p) || Number.isNaN(b)) return null;
    return (p / 100) * b;
  }, [quickPct, quickBase]);

  const addSubject = () => {
    setSubjects((prev) => [
      ...prev,
      { id: Date.now(), name: `Subject ${prev.length + 1}`, obtained: "75", total: "100" },
    ]);
  };

  const updateSubject = (id: number, field: keyof Omit<SubjectRow, "id">, value: string) => {
    setSubjects((prev) => prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  };

  const removeSubject = (id: number) => {
    if (subjects.length <= 1) return;
    setSubjects((prev) => prev.filter((row) => row.id !== id));
  };

  const gradeInfo = marksPercentage !== null ? getGradeInfo(marksPercentage) : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-black text-blue-950 sm:text-2xl">Percentage Calculator (प्रतिशत कैलकुलेटर)</h2>
          <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
            प्राप्तांक, कुल अंक, विषयवार नंबर और प्रतिशत की तुरंत सटीक गणना करें।
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "marks-to-pct" as CalcMode, label: "Marks → %" },
            { id: "pct-to-marks" as CalcMode, label: "% → Marks" },
            { id: "quick-pct" as CalcMode, label: "X% of Y" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                mode === tab.id
                  ? "bg-blue-700 text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {mode === "marks-to-pct" && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wide text-slate-700">
                {useSubjectTable ? "Subject-wise Entry" : "Direct Marks Entry"}
              </span>
              <button
                type="button"
                onClick={() => setUseSubjectTable((v) => !v)}
                className="rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-blue-700 ring-1 ring-blue-200 transition hover:bg-blue-50"
              >
                <i className="fa-solid fa-table-list mr-1.5"></i>
                {useSubjectTable ? "Switch to Simple Input" : "Calculate by Subjects"}
              </button>
            </div>

            {!useSubjectTable ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="pct-obtained" className="mb-1.5 block text-xs font-bold text-slate-700">
                    Obtained Marks (प्राप्तांक)
                  </label>
                  <input
                    id="pct-obtained"
                    type="number"
                    min={0}
                    step="any"
                    value={obtainedMarks}
                    onChange={(e) => setObtainedMarks(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base font-bold text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div>
                  <label htmlFor="pct-total" className="mb-1.5 block text-xs font-bold text-slate-700">
                    Total / Max Marks (कुल अंक)
                  </label>
                  <input
                    id="pct-total"
                    type="number"
                    min={1}
                    step="any"
                    value={totalMarks}
                    onChange={(e) => setTotalMarks(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base font-bold text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                {subjects.map((row) => (
                  <div key={row.id} className="grid grid-cols-[1fr_90px_90px_36px] items-center gap-2">
                    <input
                      type="text"
                      value={row.name}
                      onChange={(e) => updateSubject(row.id, "name", e.target.value)}
                      placeholder="Subject"
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-800 focus:border-blue-600 focus:outline-none sm:text-sm"
                    />
                    <input
                      type="number"
                      min={0}
                      value={row.obtained}
                      onChange={(e) => updateSubject(row.id, "obtained", e.target.value)}
                      aria-label={`${row.name} obtained marks`}
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold text-slate-900 focus:border-blue-600 focus:outline-none sm:text-sm"
                    />
                    <input
                      type="number"
                      min={1}
                      value={row.total}
                      onChange={(e) => updateSubject(row.id, "total", e.target.value)}
                      aria-label={`${row.name} total marks`}
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold text-slate-900 focus:border-blue-600 focus:outline-none sm:text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => removeSubject(row.id)}
                      aria-label={`Remove ${row.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100"
                    >
                      <i className="fa-solid fa-trash text-xs"></i>
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addSubject}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-100"
                >
                  <i className="fa-solid fa-plus"></i> Add Subject
                </button>
              </div>
            )}

            <div className="flex flex-wrap gap-2 pt-1 text-xs text-slate-600">
              <span>Formula:</span>
              <code className="rounded bg-white px-2 py-0.5 font-bold text-blue-900 ring-1 ring-slate-200">
                (Obtained Marks ÷ Total Marks) × 100
              </code>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 p-5 text-white shadow-lg">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-200">Calculated Percentage</div>
              <div className="mt-2 text-4xl font-black text-amber-300 sm:text-5xl">
                {marksPercentage !== null ? `${marksPercentage.toFixed(2)}%` : "—"}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-100">
                <span>Total: {activeTotals.obtained} / {activeTotals.total}</span>
                {gradeInfo && (
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-black ${gradeInfo.badge}`}>
                    Grade {gradeInfo.grade} • {gradeInfo.division}
                  </span>
                )}
              </div>

              {marksPercentage !== null && (
                <div className="mt-4">
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-300 to-emerald-400 transition-all duration-300"
                      style={{ width: `${Math.min(100, Math.max(0, marksPercentage))}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>

            {marksPercentage !== null && (
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(
                    `Marks: ${activeTotals.obtained}/${activeTotals.total} (${marksPercentage.toFixed(2)}%)`
                  );
                  triggerToast("Percentage result copied!");
                }}
                className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-xs font-extrabold text-white shadow transition hover:bg-blue-800 sm:text-sm"
              >
                <i className="fa-regular fa-copy"></i> Copy Result
              </button>
            )}
          </div>
        </div>
      )}

      {mode === "pct-to-marks" && (
        <div className="grid grid-cols-1 gap-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 md:grid-cols-3 md:items-end">
          <div>
            <label htmlFor="target-pct" className="mb-1.5 block text-xs font-bold text-slate-700">
              Percentage (%)
            </label>
            <input
              id="target-pct"
              type="number"
              min={0}
              max={100}
              step="0.01"
              value={targetPct}
              onChange={(e) => setTargetPct(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base font-bold text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="max-marks-pct" className="mb-1.5 block text-xs font-bold text-slate-700">
              Total Maximum Marks
            </label>
            <input
              id="max-marks-pct"
              type="number"
              min={1}
              step="any"
              value={maxMarksForPct}
              onChange={(e) => setMaxMarksForPct(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base font-bold text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div className="rounded-xl bg-blue-900 p-4 text-white">
            <div className="text-xs font-bold text-blue-200">Equivalent Obtained Marks</div>
            <div className="mt-1 text-2xl font-black text-amber-300">
              {convertedMarks !== null ? `${convertedMarks.toFixed(2)} / ${maxMarksForPct}` : "—"}
            </div>
          </div>
        </div>
      )}

      {mode === "quick-pct" && (
        <div className="grid grid-cols-1 gap-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 md:grid-cols-3 md:items-end">
          <div>
            <label htmlFor="quick-pct" className="mb-1.5 block text-xs font-bold text-slate-700">
              What is (%)
            </label>
            <input
              id="quick-pct"
              type="number"
              step="any"
              value={quickPct}
              onChange={(e) => setQuickPct(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base font-bold text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="quick-base" className="mb-1.5 block text-xs font-bold text-slate-700">
              Of Value
            </label>
            <input
              id="quick-base"
              type="number"
              step="any"
              value={quickBase}
              onChange={(e) => setQuickBase(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base font-bold text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div className="rounded-xl bg-emerald-700 p-4 text-white">
            <div className="text-xs font-bold text-emerald-100">Result Value</div>
            <div className="mt-1 text-2xl font-black">{quickValue !== null ? quickValue.toFixed(2) : "—"}</div>
          </div>
        </div>
      )}
    </div>
  );
}
