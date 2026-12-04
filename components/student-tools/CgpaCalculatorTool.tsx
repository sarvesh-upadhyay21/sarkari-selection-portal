"use client";

import React, { useMemo, useState } from "react";
import { useAppShell } from "@/components/AppShell";

type BoardFormula = "cbse-9.5" | "gtu-10" | "vtu-0.75" | "mu-0.5" | "custom";
type CgpaMode = "cgpa-to-pct" | "pct-to-cgpa" | "sgpa-to-cgpa";

interface SemesterRow {
  id: number;
  label: string;
  sgpa: string;
  credits: string;
}

const formulaOptions: { id: BoardFormula; label: string; hint: string }[] = [
  { id: "cbse-9.5", label: "CBSE / Standard (CGPA × 9.5)", hint: "Most Indian Boards & SSC/Govt Forms" },
  { id: "gtu-10", label: "Direct 10× Scale (CGPA × 10)", hint: "AKTU / Direct 10-Point Universities" },
  { id: "vtu-0.75", label: "VTU / Engineering ((CGPA − 0.75) × 10)", hint: "VTU & Technical Universities" },
  { id: "mu-0.5", label: "Offset 0.5 ((CGPA − 0.5) × 10)", hint: "Many State & Autonomous Colleges" },
  { id: "custom", label: "Custom Multiplier", hint: "Set your own university multiplier" },
];

export default function CgpaCalculatorTool() {
  const { triggerToast } = useAppShell();
  const [mode, setMode] = useState<CgpaMode>("cgpa-to-pct");
  const [formula, setFormula] = useState<BoardFormula>("cbse-9.5");
  const [customFactor, setCustomFactor] = useState("9.5");
  const [cgpaInput, setCgpaInput] = useState("8.4");
  const [pctInput, setPctInput] = useState("79.8");
  const [semesters, setSemesters] = useState<SemesterRow[]>([
    { id: 1, label: "Semester 1", sgpa: "8.2", credits: "20" },
    { id: 2, label: "Semester 2", sgpa: "8.6", credits: "20" },
    { id: 3, label: "Semester 3", sgpa: "8.5", credits: "22" },
    { id: 4, label: "Semester 4", sgpa: "8.9", credits: "22" },
  ]);

  const convertCgpaToPct = (cgpa: number): number | null => {
    if (Number.isNaN(cgpa) || cgpa < 0 || cgpa > 10) return null;
    if (formula === "cbse-9.5") return Math.min(100, cgpa * 9.5);
    if (formula === "gtu-10") return Math.min(100, cgpa * 10);
    if (formula === "vtu-0.75") return Math.max(0, Math.min(100, (cgpa - 0.75) * 10));
    if (formula === "mu-0.5") return Math.max(0, Math.min(100, (cgpa - 0.5) * 10));
    const factor = Number(customFactor) || 9.5;
    return Math.max(0, Math.min(100, cgpa * factor));
  };

  const convertPctToCgpa = (pct: number): number | null => {
    if (Number.isNaN(pct) || pct < 0 || pct > 100) return null;
    if (formula === "cbse-9.5") return Math.min(10, pct / 9.5);
    if (formula === "gtu-10") return Math.min(10, pct / 10);
    if (formula === "vtu-0.75") return Math.min(10, pct / 10 + 0.75);
    if (formula === "mu-0.5") return Math.min(10, pct / 10 + 0.5);
    const factor = Number(customFactor) || 9.5;
    return factor > 0 ? Math.min(10, pct / factor) : null;
  };

  const pctResult = useMemo(() => convertCgpaToPct(Number(cgpaInput)), [cgpaInput, formula, customFactor]);
  const cgpaResult = useMemo(() => convertPctToCgpa(Number(pctInput)), [pctInput, formula, customFactor]);

  const sgpaSummary = useMemo(() => {
    let weightedSum = 0;
    let totalCredits = 0;
    for (const sem of semesters) {
      const s = Number(sem.sgpa);
      const c = Number(sem.credits);
      if (!Number.isNaN(s) && !Number.isNaN(c) && c > 0) {
        weightedSum += s * c;
        totalCredits += c;
      }
    }
    if (totalCredits <= 0) return null;
    const cgpa = weightedSum / totalCredits;
    return { cgpa, totalCredits, pct: convertCgpaToPct(cgpa) };
  }, [semesters, formula, customFactor]);

  const addSemester = () => {
    setSemesters((prev) => [
      ...prev,
      { id: Date.now(), label: `Semester ${prev.length + 1}`, sgpa: "8.0", credits: "20" },
    ]);
  };

  const updateSemester = (id: number, field: keyof Omit<SemesterRow, "id">, value: string) => {
    setSemesters((prev) => prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  };

  const removeSemester = (id: number) => {
    if (semesters.length <= 1) return;
    setSemesters((prev) => prev.filter((row) => row.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-black text-blue-950 sm:text-2xl">
            CGPA to Percentage Calculator (CGPA / GPA कन्वर्टर)
          </h2>
          <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
            CBSE, University और Engineering Scale के अनुसार CGPA, SGPA और प्रतिशत तुरंत कन्वर्ट करें।
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "cgpa-to-pct" as CgpaMode, label: "CGPA → %" },
            { id: "pct-to-cgpa" as CgpaMode, label: "% → CGPA" },
            { id: "sgpa-to-cgpa" as CgpaMode, label: "SGPA → CGPA" },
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

      {/* Formula Picker */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
        <label htmlFor="cgpa-formula" className="mb-1.5 block text-xs font-extrabold uppercase text-slate-700">
          University / Board Conversion Formula
        </label>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <select
            id="cgpa-formula"
            value={formula}
            onChange={(e) => setFormula(e.target.value as BoardFormula)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-blue-600 focus:outline-none"
          >
            {formulaOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
          {formula === "custom" ? (
            <input
              type="number"
              step="0.1"
              min="1"
              value={customFactor}
              onChange={(e) => setCustomFactor(e.target.value)}
              placeholder="Multiplier (e.g. 9.5)"
              aria-label="Custom CGPA multiplier"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          ) : (
            <div className="flex items-center rounded-xl bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-900">
              <i className="fa-solid fa-circle-info mr-2 text-blue-600"></i>
              {formulaOptions.find((f) => f.id === formula)?.hint}
            </div>
          )}
        </div>
      </div>

      {mode === "cgpa-to-pct" && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-6">
            <div>
              <label htmlFor="cgpa-val" className="mb-1.5 block text-xs font-bold uppercase text-slate-700">
                Enter CGPA (0.0 – 10.0)
              </label>
              <input
                id="cgpa-val"
                type="number"
                min={0}
                max={10}
                step="0.01"
                value={cgpaInput}
                onChange={(e) => setCgpaInput(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-xl font-black text-blue-950 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="rounded-xl bg-slate-50 p-3.5">
              <div className="mb-2 text-xs font-extrabold text-slate-700">Quick Reference Chart</div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs sm:grid-cols-6">
                {[10, 9.5, 9, 8.5, 8, 7].map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => setCgpaInput(String(sample))}
                    className="rounded-lg border border-slate-200 bg-white p-2 transition hover:border-blue-400 hover:bg-blue-50"
                  >
                    <div className="font-black text-blue-950">{sample}</div>
                    <div className="text-[10px] font-semibold text-slate-500">
                      {convertCgpaToPct(sample)?.toFixed(1)}%
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 p-6 text-white shadow-lg lg:col-span-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-blue-200">Equivalent Percentage</div>
              <div className="mt-2 text-4xl font-black text-amber-300 sm:text-5xl">
                {pctResult !== null ? `${pctResult.toFixed(2)}%` : "Invalid CGPA"}
              </div>
              {pctResult !== null && (
                <p className="mt-2 text-xs text-blue-100 sm:text-sm">
                  {pctResult >= 60 ? "First Division (≥ 60%)" : pctResult >= 45 ? "Second Division" : "Pass / Third Division"}
                </p>
              )}
            </div>
            {pctResult !== null && (
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(`CGPA ${cgpaInput} = ${pctResult.toFixed(2)}%`);
                  triggerToast("CGPA conversion copied!");
                }}
                className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-2 text-xs font-black text-blue-950 hover:bg-amber-300 sm:text-sm"
              >
                <i className="fa-regular fa-copy"></i> Copy Result
              </button>
            )}
          </div>
        </div>
      )}

      {mode === "pct-to-cgpa" && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <label htmlFor="pct-to-cgpa-val" className="mb-1.5 block text-xs font-bold uppercase text-slate-700">
              Enter Percentage (0 – 100%)
            </label>
            <input
              id="pct-to-cgpa-val"
              type="number"
              min={0}
              max={100}
              step="0.01"
              value={pctInput}
              onChange={(e) => setPctInput(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-xl font-black text-blue-950 focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-emerald-700 to-green-800 p-5 text-white shadow-lg">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-100">Equivalent CGPA (10-Point)</div>
            <div className="mt-2 text-4xl font-black text-amber-300">
              {cgpaResult !== null ? cgpaResult.toFixed(2) : "Invalid %"}
            </div>
          </div>
        </div>
      )}

      {mode === "sgpa-to-cgpa" && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 lg:col-span-7">
            <div className="grid grid-cols-[1fr_90px_90px_36px] gap-2 text-[11px] font-extrabold uppercase text-slate-500">
              <span>Semester</span>
              <span>SGPA</span>
              <span>Credits</span>
              <span></span>
            </div>
            {semesters.map((sem) => (
              <div key={sem.id} className="grid grid-cols-[1fr_90px_90px_36px] items-center gap-2">
                <input
                  type="text"
                  value={sem.label}
                  onChange={(e) => updateSemester(sem.id, "label", e.target.value)}
                  className="rounded-lg border border-slate-300 px-2.5 py-2 text-xs font-semibold text-slate-800 sm:text-sm"
                />
                <input
                  type="number"
                  step="0.01"
                  min={0}
                  max={10}
                  value={sem.sgpa}
                  onChange={(e) => updateSemester(sem.id, "sgpa", e.target.value)}
                  className="rounded-lg border border-slate-300 px-2.5 py-2 text-xs font-bold text-slate-900 sm:text-sm"
                />
                <input
                  type="number"
                  min={1}
                  value={sem.credits}
                  onChange={(e) => updateSemester(sem.id, "credits", e.target.value)}
                  className="rounded-lg border border-slate-300 px-2.5 py-2 text-xs font-bold text-slate-900 sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => removeSemester(sem.id)}
                  aria-label={`Remove ${sem.label}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100"
                >
                  <i className="fa-solid fa-trash text-xs"></i>
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addSemester}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-100"
            >
              <i className="fa-solid fa-plus"></i> Add Semester
            </button>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-blue-900 to-indigo-950 p-6 text-white shadow-lg lg:col-span-5">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-200">Cumulative CGPA</div>
            <div className="mt-2 text-4xl font-black text-amber-300">
              {sgpaSummary ? sgpaSummary.cgpa.toFixed(2) : "—"}
            </div>
            {sgpaSummary && (
              <div className="mt-3 space-y-1 text-sm text-blue-100">
                <div>
                  Converted Percentage:{" "}
                  <strong className="text-white">{sgpaSummary.pct !== null ? `${sgpaSummary.pct.toFixed(2)}%` : "—"}</strong>
                </div>
                <div>Total Credits: {sgpaSummary.totalCredits}</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
