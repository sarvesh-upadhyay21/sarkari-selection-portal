"use client";

import { useEffect, useRef } from "react";
import type { ExamConfig, PassageItem } from "@/lib/examTypingConfig";

interface TypingWindowStepProps {
  exam: ExamConfig;
  passage: PassageItem;
  language: string;
  typedText: string;
  backspaceCount: number;
  durationMinutes: number;
  inputLimit: number;
  remainingSeconds: number;
  onTextChange: (text: string) => void;
  onBackspace: () => void;
  onCancel: () => void;
  onSubmit: () => void;
}

function getLayout(language: string): string {
  if (language.includes("Krutidev")) return "Krutidev 010";
  if (language.includes("Inscript")) return "Mangal Inscript";
  if (language.includes("Remington")) return "Mangal Remington Gail";
  return "QWERTY";
}

export default function TypingWindowStep(props: TypingWindowStepProps) {
  const minutes = String(Math.floor(props.remainingSeconds / 60)).padStart(2, "0");
  const seconds = String(props.remainingSeconds % 60).padStart(2, "0");
  const wordCount = props.typedText.trim() ? props.typedText.trim().split(/\s+/).length : 0;
  const referenceWords = props.passage.text.trim().split(/\s+/);
  const limitReached = props.exam.inputType === "Words"
    ? wordCount >= props.inputLimit
    : props.typedText.length >= props.inputLimit;
  const activeWordIndex = wordCount;
  const activeWordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    activeWordRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [activeWordIndex]);

  const handleChange = (nextText: string) => {
    const limited = props.exam.inputType === "Words"
      ? nextText.trim().split(/\s+/).slice(0, props.inputLimit).join(" ")
      : nextText.slice(0, props.inputLimit);
    props.onTextChange(limited);
  };

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-blue-700 px-4 py-3 text-center text-sm font-black text-white sm:text-base">
        Typing Test Id [{props.passage.id}] - {props.passage.title}
      </header>
      <div className="bg-slate-950 px-4 py-2 text-sm font-bold text-white">{props.exam.title}</div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-black text-blue-800" aria-hidden="true">GC</span>
          <span className="text-sm font-bold">Guest Candidate</span>
        </div>
        <div className={`font-mono text-lg font-black ${props.remainingSeconds < 60 ? "text-red-600" : "text-slate-900"}`} aria-live="polite">
          Time left: {minutes}:{seconds}
        </div>
      </div>
      <div className="bg-blue-600 px-4 py-2 text-center text-xs font-bold text-white sm:text-sm">
        Keyboard Layout: {getLayout(props.language)} <span className="mx-2 opacity-60">|</span> Language: {props.language}
      </div>

      <div className="mx-auto max-w-5xl space-y-4 p-4 sm:p-6">
        <section
          className="max-h-64 overflow-y-auto rounded-xl border border-slate-300 bg-white p-5 text-base leading-8 shadow-sm select-none"
          onCopy={(event) => event.preventDefault()}
          onContextMenu={(event) => event.preventDefault()}
          aria-label="Reference passage"
        >
          {referenceWords.map((word, index) => (
            <span
              key={`${index}-${word}`}
              ref={index === activeWordIndex ? activeWordRef : null}
              className={index === activeWordIndex ? "rounded bg-amber-100" : undefined}
            >
              {word}{index < referenceWords.length - 1 ? " " : ""}
            </span>
          ))}
        </section>
        <label className="block text-sm font-bold text-slate-700" htmlFor="typing-input">
          Type the passage below
          <textarea
            id="typing-input"
            autoFocus
            value={props.typedText}
            onChange={(event) => handleChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Backspace") props.onBackspace();
              if (event.key === " " && limitReached && props.exam.inputType === "Words") event.preventDefault();
              if (event.key === " " && props.exam.inputType === "Characters" && limitReached) event.preventDefault();
            }}
            onPaste={(event) => event.preventDefault()}
            onCopy={(event) => event.preventDefault()}
            onCut={(event) => event.preventDefault()}
            onDrop={(event) => event.preventDefault()}
            onDragOver={(event) => event.preventDefault()}
            spellCheck={false}
            rows={9}
            placeholder="Click here and start typing the passage above..."
            className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-white p-4 text-base leading-7 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </label>
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-slate-500">
          <span>Words typed: {wordCount} / {props.exam.inputType === "Words" ? props.inputLimit : "—"}</span>
          <span>Backspace presses: {props.backspaceCount}</span>
          <span>Time limit: {props.durationMinutes} minutes</span>
        </div>
        <div className="flex justify-between gap-3 border-t border-slate-200 pt-4">
          <button type="button" onClick={props.onCancel} className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-bold text-slate-700 hover:bg-slate-50">Cancel</button>
          <button type="button" onClick={props.onSubmit} className="rounded-lg bg-emerald-600 px-6 py-2.5 font-black text-white hover:bg-emerald-700">Submit</button>
        </div>
      </div>
    </main>
  );
}
