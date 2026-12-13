"use client";

import type { ExamConfig, PassageItem } from "@/lib/examTypingConfig";

interface ExamInstructionsStepProps {
  exam: ExamConfig;
  passage: PassageItem;
  candidateName: string;
  durationMinutes: number;
  onStart: () => void;
}

export default function ExamInstructionsStep({ exam, passage, candidateName, durationMinutes, onStart }: ExamInstructionsStepProps) {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Personal Information", candidateName || "Guest Candidate"],
            ["Exam Description", exam.title],
            ["Passage Detail", `Id- ${passage.id} - ${passage.title}`],
          ].map(([label, value]) => (
            <section key={label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p>
              <p className="mt-2 text-base font-black text-slate-900">{value}</p>
            </section>
          ))}
        </div>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-black text-slate-900">Instructions:</h1>
          <div className="my-4 border-t border-slate-200" />
          <ol className="list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-700">
            {exam.instructions.map((instruction, index) => (
              <li key={`${index}-${instruction}`}>{instruction}</li>
            ))}
            <li>The test will begin as soon as you type your first character. Your selected duration is {durationMinutes} minutes.</li>
          </ol>
          <button type="button" onClick={onStart} className="mt-7 rounded-lg bg-blue-700 px-7 py-3 font-black text-white shadow hover:bg-blue-800">
            Start Typing
          </button>
        </section>
      </div>
    </main>
  );
}
