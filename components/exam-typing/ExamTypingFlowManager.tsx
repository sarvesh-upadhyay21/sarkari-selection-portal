"use client";

import { useCallback, useEffect, useState } from "react";
import type { ExamConfig, ExamTypingSession, PassageItem } from "@/lib/examTypingConfig";
import PassageSetupStep from "@/components/exam-typing/PassageSetupStep";
import ExamInstructionsStep from "@/components/exam-typing/ExamInstructionsStep";
import TypingWindowStep from "@/components/exam-typing/TypingWindowStep";
import PerformanceDashboardStep from "@/components/exam-typing/PerformanceDashboardStep";

interface ExamTypingFlowManagerProps {
  exam: ExamConfig;
}

const CHROME_EVENT = "rvtyping:distraction-free";

function createInitialSession(exam: ExamConfig): ExamTypingSession {
  return {
    step: "setup",
    selectedLanguage: "",
    selectedDate: "",
    specialMode: false,
    selectedPassage: null,
    durationMinutes: exam.defaultDurationMinutes,
    inputLimit: exam.inputLimit,
    typedText: "",
    backspaceCount: 0,
    startedAt: null,
    remainingSeconds: exam.defaultDurationMinutes * 60,
    timeTakenSeconds: 0,
    speedByAllottedTime: true,
    detailedComparison: true,
  };
}

function isStep(value: unknown): value is ExamTypingSession["step"] {
  return value === "setup" || value === "instructions" || value === "typing" || value === "result";
}

function isPassage(value: unknown): value is PassageItem {
  if (typeof value !== "object" || value === null) return false;
  const passage = value as Record<string, unknown>;
  return (
    typeof passage.id === "string" &&
    typeof passage.title === "string" &&
    typeof passage.language === "string" &&
    typeof passage.text === "string" &&
    (passage.difficulty === "B" || passage.difficulty === "E" || passage.difficulty === "M" || passage.difficulty === "H") &&
    typeof passage.date === "string" &&
    typeof passage.special === "boolean"
  );
}

function isSession(value: unknown): value is ExamTypingSession {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    isStep(candidate.step) &&
    typeof candidate.selectedLanguage === "string" &&
    typeof candidate.selectedDate === "string" &&
    typeof candidate.specialMode === "boolean" &&
    (candidate.selectedPassage === null || isPassage(candidate.selectedPassage)) &&
    typeof candidate.durationMinutes === "number" &&
    typeof candidate.inputLimit === "number" &&
    typeof candidate.typedText === "string" &&
    typeof candidate.backspaceCount === "number" &&
    (candidate.startedAt === null || typeof candidate.startedAt === "number") &&
    typeof candidate.remainingSeconds === "number" &&
    typeof candidate.timeTakenSeconds === "number" &&
    typeof candidate.speedByAllottedTime === "boolean" &&
    typeof candidate.detailedComparison === "boolean"
  );
}

export default function ExamTypingFlowManager({ exam }: ExamTypingFlowManagerProps) {
  const storageKey = `rvtyping-flow-${exam.slug}`;
  const [session, setSession] = useState<ExamTypingSession>(() => createInitialSession(exam));
  const [ready, setReady] = useState(false);

  const updateSession = useCallback((update: Partial<ExamTypingSession>) => {
    setSession((current) => ({ ...current, ...update }));
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isSession(parsed)) {
          setSession(parsed);
        }
      }
    } catch (error) {
      console.error("Could not restore the typing test session.", error);
    } finally {
      setReady(true);
    }
  }, [storageKey]);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(session));
    } catch (error) {
      console.error("Could not save the typing test session.", error);
    }
    window.dispatchEvent(new CustomEvent(CHROME_EVENT, {
      detail: session.step === "instructions" || session.step === "typing",
    }));
  }, [ready, session, storageKey]);

  useEffect(() => {
    if (!ready || session.step !== "typing" || session.startedAt === null) return;
    const timer = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - (session.startedAt ?? Date.now())) / 1000);
      const allotted = session.durationMinutes * 60;
      const remaining = Math.max(0, allotted - elapsed);
      setSession((current) => ({
        ...current,
        remainingSeconds: remaining,
        timeTakenSeconds: Math.min(elapsed, allotted),
        step: remaining === 0 ? "result" : current.step,
      }));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [ready, session.step, session.startedAt, session.durationMinutes]);

  const selectedPassage = session.selectedPassage;
  const [candidateName, setCandidateName] = useState("Guest Candidate");

  useEffect(() => {
    try {
      setCandidateName(window.localStorage.getItem("rvtyping-candidate-name") || "Guest Candidate");
    } catch (error) {
      console.error("Could not read the candidate name.", error);
    }
  }, []);

  const handleSubmit = () => {
    if (!window.confirm("Submit this typing test and view your performance?")) return;
    const elapsed = session.startedAt === null
      ? 0
      : Math.floor((Date.now() - session.startedAt) / 1000);
    updateSession({
      step: "result",
      timeTakenSeconds: Math.min(elapsed, session.durationMinutes * 60),
      remainingSeconds: Math.max(0, session.durationMinutes * 60 - elapsed),
    });
  };

  const handleCancel = () => {
    if (!window.confirm("Cancel this test and return to passage setup? Your current typing will be cleared.")) return;
    updateSession({
      step: "setup",
      typedText: "",
      backspaceCount: 0,
      startedAt: null,
      timeTakenSeconds: 0,
      remainingSeconds: session.durationMinutes * 60,
    });
  };

  const startRetake = () => updateSession({
    step: "instructions",
    typedText: "",
    backspaceCount: 0,
    startedAt: null,
    timeTakenSeconds: 0,
    remainingSeconds: session.durationMinutes * 60,
  });

  const chooseAnotherPassage = () => updateSession({
    step: "setup",
    selectedPassage: null,
    typedText: "",
    backspaceCount: 0,
    startedAt: null,
    timeTakenSeconds: 0,
    remainingSeconds: session.durationMinutes * 60,
  });

  if (!ready) return <div className="min-h-64" aria-label="Loading saved typing session" />;

  if (session.step === "setup") {
    return (
      <PassageSetupStep
        exam={exam}
        selectedLanguage={session.selectedLanguage}
        selectedDate={session.selectedDate}
        specialMode={session.specialMode}
        selectedPassage={selectedPassage}
        durationMinutes={session.durationMinutes}
        inputLimit={session.inputLimit}
        onLanguageChange={(selectedLanguage) => updateSession({ selectedLanguage })}
        onDateChange={(selectedDate) => updateSession({ selectedDate })}
        onSpecialModeChange={(specialMode) => updateSession({ specialMode })}
        onPassageChange={(selectedPassage: PassageItem | null) => updateSession({
          selectedPassage,
          selectedDate: selectedPassage?.date ?? session.selectedDate,
        })}
        onDurationChange={(durationMinutes) => updateSession({
          durationMinutes,
          remainingSeconds: durationMinutes * 60,
        })}
        onInputLimitChange={(inputLimit) => updateSession({ inputLimit })}
        onNext={() => updateSession({
          step: "instructions",
          typedText: "",
          backspaceCount: 0,
          startedAt: null,
          timeTakenSeconds: 0,
          remainingSeconds: session.durationMinutes * 60,
        })}
      />
    );
  }

  if (!selectedPassage) {
    return (
      <div className="mx-auto max-w-xl rounded-xl bg-amber-50 p-6 text-center">
        <p className="font-bold text-amber-900">Your saved session has no passage selected.</p>
        <button type="button" onClick={chooseAnotherPassage} className="mt-4 rounded-lg bg-blue-700 px-4 py-2 font-bold text-white">Return to setup</button>
      </div>
    );
  }

  if (session.step === "instructions") {
    return (
      <ExamInstructionsStep
        exam={exam}
        passage={selectedPassage}
        candidateName={candidateName}
        durationMinutes={session.durationMinutes}
        onStart={() => updateSession({ step: "typing" })}
      />
    );
  }

  if (session.step === "typing") {
    return (
      <TypingWindowStep
        exam={exam}
        passage={selectedPassage}
        language={session.selectedLanguage}
        typedText={session.typedText}
        backspaceCount={session.backspaceCount}
        durationMinutes={session.durationMinutes}
        inputLimit={session.inputLimit}
        remainingSeconds={session.remainingSeconds}
        onTextChange={(typedText) => updateSession({
          typedText,
          startedAt: session.startedAt ?? (typedText ? Date.now() : null),
        })}
        onBackspace={() => updateSession({ backspaceCount: session.backspaceCount + 1 })}
        onCancel={handleCancel}
        onSubmit={handleSubmit}
      />
    );
  }

  return (
    <PerformanceDashboardStep
      exam={exam}
      passage={selectedPassage}
      typedText={session.typedText}
      backspaceCount={session.backspaceCount}
      durationMinutes={session.durationMinutes}
      timeTakenSeconds={session.timeTakenSeconds}
      speedByAllottedTime={session.speedByAllottedTime}
      detailedComparison={session.detailedComparison}
      onSpeedModeChange={(speedByAllottedTime) => updateSession({ speedByAllottedTime })}
      onDetailedComparisonChange={(detailedComparison) => updateSession({ detailedComparison })}
      onRetake={startRetake}
      onChoosePassage={chooseAnotherPassage}
    />
  );
}
