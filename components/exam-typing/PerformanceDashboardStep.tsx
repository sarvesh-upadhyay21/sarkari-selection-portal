"use client";

import type { ExamConfig, PassageItem } from "@/lib/examTypingConfig";
import { evaluateTyping } from "@/lib/typingEvaluator";

interface PerformanceDashboardStepProps {
  exam: ExamConfig;
  passage: PassageItem;
  typedText: string;
  backspaceCount: number;
  durationMinutes: number;
  timeTakenSeconds: number;
  speedByAllottedTime: boolean;
  detailedComparison: boolean;
  onSpeedModeChange: (enabled: boolean) => void;
  onDetailedComparisonChange: (enabled: boolean) => void;
  onRetake: () => void;
  onChoosePassage: () => void;
}

const metricCards = [
  { label: "Keystrokes Typed", key: "keystrokes" },
  { label: "Total Words Typed", key: "totalWords" },
  { label: "Mistakes Allowed", key: "mistakesAllowed" },
  { label: "Total Wrong Words", key: "wrongWords" },
  { label: "Gross Speed", key: "grossWpm" },
  { label: "Net Speed", key: "netWpm" },
] as const;

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export default function PerformanceDashboardStep(props: PerformanceDashboardStepProps) {
  const allottedSeconds = props.durationMinutes * 60;
  const metrics = evaluateTyping(props.passage.text, props.typedText, {
    elapsedSeconds: props.timeTakenSeconds,
    allottedSeconds,
    speedByAllottedTime: props.speedByAllottedTime,
    allowedErrorPercentage: props.exam.allowedErrorPercentage,
    minGrossSpeedWpm: props.exam.minGrossSpeedWpm,
    minNetSpeedWpm: props.exam.minNetSpeedWpm,
  });
  const rows = Math.max(Math.ceil(metrics.comparison.length / 14), 1);
  const timeTaken = formatTime(props.timeTakenSeconds);

  const metricValues: Record<(typeof metricCards)[number]["key"], string> = {
    keystrokes: metrics.keystrokes.toLocaleString(),
    totalWords: metrics.totalWords.toLocaleString(),
    mistakesAllowed: `${metrics.mistakesAllowed} (${props.exam.allowedErrorPercentage}%)`,
    wrongWords: `${metrics.wrongWords} (${metrics.errorPercentage.toFixed(1)}%)`,
    grossWpm: `${metrics.grossWpm.toFixed(1)} WPM (min. ${props.exam.minGrossSpeedWpm})`,
    netWpm: `${metrics.netWpm.toFixed(1)} WPM`,
  };

  const colorFor = (status: string) => {
    if (status === "matched") return "bg-emerald-100 text-emerald-900";
    if (status === "wrong" || status === "omitted") return "bg-rose-100 text-rose-900";
    return "bg-emerald-100 text-emerald-900";
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 sm:px-7">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-sm font-black text-white">RV</div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-700">RVTyping</p>
              <h1 className="text-2xl font-black text-slate-900">Performance Dashboard</h1>
            </div>
          </div>
          <label className="flex items-center gap-3 text-sm font-bold text-slate-700">
            Speed based on Time Duration
            <input
              type="checkbox"
              checked={props.speedByAllottedTime}
              onChange={(event) => props.onSpeedModeChange(event.target.checked)}
              className="h-5 w-5 accent-blue-700"
            />
          </label>
        </header>

        <section className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Exam Title", props.exam.title],
            ["Total Key Strokes Given", metrics.keystrokes.toLocaleString()],
            ["Typing Date", new Date().toLocaleDateString()],
            ["Passage Title", props.passage.title],
            ["Time Duration", `${props.durationMinutes} minutes`],
            ["Time Taken", timeTaken],
          ].map(([label, value]) => (
            <div key={label} className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p>
              <p className="mt-1 break-words text-sm font-bold text-slate-900">{value}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {metricCards.map((card) => (
            <div key={card.key} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-bold text-slate-500">{card.label}</p>
              <p className={`mt-2 text-lg font-black ${
                card.key === "wrongWords" && metrics.wrongWords > metrics.mistakesAllowed
                  ? "text-rose-600"
                  : "text-slate-900"
              }`}>
                {metricValues[card.key]}
              </p>
            </div>
          ))}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-bold text-slate-500">Backspace Count</p>
            <p className="mt-2 text-lg font-black text-slate-900">{props.backspaceCount.toLocaleString()}</p>
          </div>
          <div className={`rounded-xl border p-4 shadow-sm ${metrics.qualified ? "border-emerald-200 bg-emerald-50" : "border-rose-200 bg-rose-50"}`}>
            <p className="text-xs font-bold text-slate-600">Status</p>
            <p className={`mt-2 text-lg font-black ${metrics.qualified ? "text-emerald-700" : "text-rose-700"}`}>
              {metrics.qualified ? "Qualified" : "Unqualified"}
            </p>
          </div>
        </section>

        <aside className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm font-semibold text-blue-950">
          Minimum {props.exam.minGrossSpeedWpm} WPM gross speed and {props.exam.minNetSpeedWpm} WPM net speed are required to qualify, with no more than {props.exam.allowedErrorPercentage}% errors.
        </aside>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-4">
            <h2 className="text-lg font-black text-slate-900">Detailed Comparison</h2>
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
              Detailed Comparison
              <input
                type="checkbox"
                checked={props.detailedComparison}
                onChange={(event) => props.onDetailedComparisonChange(event.target.checked)}
                className="h-4 w-4 accent-blue-700"
              />
            </label>
          </div>
          {props.detailedComparison && (
            <>
              <div className="grid grid-cols-2 bg-slate-100 text-sm font-black text-slate-800">
                <h3 className="border-r border-slate-200 p-3">Original Passage</h3>
                <h3 className="p-3">Typed Passage</h3>
              </div>
              <div className="max-h-[28rem] overflow-auto">
                {Array.from({ length: rows }, (_, row) => {
                  const comparisonRow = metrics.comparison.slice(row * 14, row * 14 + 14);
                  return (
                    <div key={row} className="grid grid-cols-2 border-t border-slate-100 text-sm leading-7">
                      <div className="border-r border-slate-100 p-3">
                        <span className="mr-2 select-none text-xs text-slate-400">{row + 1}</span>
                        {comparisonRow.map((token, index) => (
                          <span key={`${row}-o-${index}`} className={`${colorFor(token.status)} mr-1 rounded px-1`}>
                            {token.original || "—"}
                          </span>
                        ))}
                      </div>
                      <div className="p-3">
                        <span className="mr-2 select-none text-xs text-slate-400">{row + 1}</span>
                        {comparisonRow.map((token, index) => (
                          <span key={`${row}-t-${index}`} className={`${colorFor(token.status)} mr-1 rounded px-1`}>
                            {token.typed || "—"}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </section>

        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={props.onRetake} className="rounded-lg bg-blue-700 px-5 py-2.5 font-bold text-white hover:bg-blue-800">Retake Test</button>
          <button type="button" onClick={props.onChoosePassage} className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-bold text-slate-700 hover:bg-slate-50">Choose Another Passage</button>
          <a href="/exam-mode" className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-bold text-slate-700 hover:bg-slate-50">Back to All Exams</a>
        </div>
      </div>
    </main>
  );
}
