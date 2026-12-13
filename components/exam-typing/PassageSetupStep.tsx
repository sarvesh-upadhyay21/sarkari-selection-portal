"use client";

import { useMemo, useState } from "react";
import type { ExamConfig, PassageItem } from "@/lib/examTypingConfig";
import { getDailyPassages, SPECIAL_PASSAGES } from "@/lib/examTypingConfig";

interface PassageSetupStepProps {
  exam: ExamConfig;
  selectedLanguage: string;
  selectedDate: string;
  specialMode: boolean;
  selectedPassage: PassageItem | null;
  durationMinutes: number;
  inputLimit: number;
  onLanguageChange: (language: string) => void;
  onDateChange: (date: string) => void;
  onSpecialModeChange: (enabled: boolean) => void;
  onPassageChange: (passage: PassageItem | null) => void;
  onDurationChange: (duration: number) => void;
  onInputLimitChange: (limit: number) => void;
  onNext: () => void;
}

const difficultyLabels = { B: "Basic", E: "Easy", M: "Moderate", H: "Hard" };

export default function PassageSetupStep(props: PassageSetupStepProps) {
  const [customOpen, setCustomOpen] = useState(false);
  const [customTitle, setCustomTitle] = useState("");
  const [customText, setCustomText] = useState("");
  const currentDate = new Date();
  const today = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(currentDate.getDate()).padStart(2, "0")}`;

  const date = props.selectedDate || today;
  const specialMode = props.specialMode;

  const passages = useMemo(() => {
    const source = specialMode ? SPECIAL_PASSAGES : getDailyPassages(date);
    const language = props.selectedLanguage.startsWith("Hindi") ? "Hindi" : props.selectedLanguage;
    return source.filter((passage) => passage.language === language);
  }, [date, props.selectedLanguage, specialMode]);

  const chooseLanguage = (language: string) => {
    props.onLanguageChange(language);
    props.onPassageChange(null);
  };

  const addCustomPassage = () => {
    const language = props.selectedLanguage.startsWith("Hindi") ? "Hindi" : props.selectedLanguage;
    const customPassage: PassageItem = {
      id: `custom-${Date.now()}`,
      title: customTitle.trim(),
      language,
      text: customText.trim(),
      difficulty: "B",
      date,
      special: false,
    };
    props.onPassageChange(customPassage);
    setCustomTitle("");
    setCustomText("");
    setCustomOpen(false);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">Select passage for the typing exam</p>
          <h1 className="mt-1 text-2xl font-black text-slate-900 sm:text-3xl">{props.exam.title}</h1>
        </div>
        <a href="/exam-mode" className="shrink-0 text-sm font-bold text-blue-700 hover:underline">
          Choose any other exam →
        </a>
      </header>

      <section className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-5 bg-slate-50 p-6 sm:p-8">
          <div>
            <h2 className="text-xl font-black text-slate-900">Start Typing</h2>
            <div className="mt-2 h-1 w-14 rounded-full bg-blue-600" />
          </div>
          <p className="text-sm leading-6 text-slate-600">
            Please choose between Special Passages (legal matter, previous exams etc.) or selecting a date for daily passages, then proceed.
          </p>
          <p className="text-xs font-medium text-slate-500">Difficulty: B - Basic, E - Easy, M - Moderate, H - Hard</p>
          <button
            type="button"
            onClick={() => setCustomOpen(true)}
            className="rounded-lg border border-blue-200 bg-white px-4 py-2.5 text-sm font-bold text-blue-700 hover:bg-blue-50"
          >
            + Custom Passage
          </button>
        </div>

        <div className="space-y-4 p-6 sm:p-8">
          <button
            type="button"
            onClick={() => {
              props.onSpecialModeChange(!specialMode);
              props.onPassageChange(null);
            }}
            aria-pressed={specialMode}
            className={`w-full rounded-lg px-4 py-3 text-sm font-bold transition ${
              specialMode ? "bg-blue-800 text-white" : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            {specialMode ? "Showing Special Passages" : "Click for Special Passages"}
          </button>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-bold text-slate-700">
              Select Language
              <select
                value={props.selectedLanguage}
                onChange={(event) => chooseLanguage(event.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-medium outline-none focus:border-blue-500"
              >
                <option value="">Clear Selection</option>
                {props.exam.languages.map((language) => <option key={language} value={language}>{language}</option>)}
              </select>
            </label>

            <label className="block text-sm font-bold text-slate-700">
              Select Date
              <input
                type="date"
                value={date}
                max={today}
                onChange={(event) => {
                  props.onDateChange(event.target.value);
                  props.onPassageChange(null);
                }}
                disabled={specialMode}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-medium outline-none focus:border-blue-500 disabled:bg-slate-100"
              />
            </label>
          </div>

          <label className="block text-sm font-bold text-slate-700">
            Select Passage
            <select
              value={props.selectedPassage?.id ?? ""}
              onChange={(event) => props.onPassageChange(passages.find((passage) => passage.id === event.target.value) ?? null)}
              disabled={!props.selectedLanguage || passages.length === 0}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-medium outline-none focus:border-blue-500 disabled:bg-slate-100"
            >
              <option value="">Choose a passage</option>
              {passages.map((passage) => (
                <option key={passage.id} value={passage.id}>
                  [{passage.difficulty} - {difficultyLabels[passage.difficulty]}] {passage.title}
                </option>
              ))}
              {props.selectedPassage?.id.startsWith("custom-") && (
                <option value={props.selectedPassage.id}>[B - Basic] {props.selectedPassage.title} (Custom)</option>
              )}
            </select>
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-bold text-slate-700">
              Time Duration
              <select
                value={props.durationMinutes}
                onChange={(event) => props.onDurationChange(Number(event.target.value))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-medium"
              >
                {[5, 10, 15, 20, 30].map((minutes) => (
                  <option key={minutes} value={minutes}>{minutes} minutes</option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-bold text-slate-700">
              Input Limit
              <input
                type="number"
                min={1}
                max={100000}
                value={props.inputLimit}
                onChange={(event) => props.onInputLimitChange(Math.max(1, Number(event.target.value) || 1))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-medium"
              />
              <span className="mt-1 block text-xs font-medium text-slate-500">Input Type: {props.exam.inputType}</span>
            </label>
          </div>

          <button
            type="button"
            disabled={!props.selectedLanguage || !props.selectedPassage}
            onClick={props.onNext}
            className="w-full rounded-lg bg-blue-700 px-5 py-3 font-black text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Next
          </button>
        </div>
      </section>

      {customOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 p-4" role="dialog" aria-modal="true" aria-labelledby="custom-passage-title">
          <div className="w-full max-w-xl space-y-4 rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4">
              <h2 id="custom-passage-title" className="text-xl font-black text-slate-900">Create a custom passage</h2>
              <button type="button" onClick={() => setCustomOpen(false)} aria-label="Close dialog" className="text-xl text-slate-500">×</button>
            </div>
            <label className="block text-sm font-bold text-slate-700">
              Passage title
              <input value={customTitle} onChange={(event) => setCustomTitle(event.target.value)} maxLength={100} className="mt-1 w-full rounded-lg border border-slate-300 p-2.5 font-normal" />
            </label>
            <label className="block text-sm font-bold text-slate-700">
              Passage text
              <textarea value={customText} onChange={(event) => setCustomText(event.target.value)} rows={8} maxLength={10000} className="mt-1 w-full rounded-lg border border-slate-300 p-2.5 font-normal" />
            </label>
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setCustomOpen(false)} className="rounded-lg border border-slate-300 px-4 py-2 font-bold text-slate-700">Cancel</button>
              <button
                type="button"
                disabled={!props.selectedLanguage || !customTitle.trim() || !customText.trim()}
                onClick={addCustomPassage}
                className="rounded-lg bg-blue-700 px-4 py-2 font-bold text-white disabled:bg-slate-300"
              >
                Use passage
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
