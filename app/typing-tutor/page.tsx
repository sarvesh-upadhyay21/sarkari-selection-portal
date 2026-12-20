"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import AnimatedKeyboardHands from "@/components/typing/AnimatedKeyboardHands";
import EnglishTypingTutorialCard from "@/components/typing/EnglishTypingTutorialCard";
import EnglishTutorArticle from "@/components/typing/EnglishTutorArticle";
import { ADVANCE_CHAPTERS, BEGINNER_CHAPTERS, KRUTIDEV_CHAPTERS, MANGAL_CHAPTERS, TutorChapter } from "@/lib/englishTutorChapters";
import { TutorType, formatTime, tutorLessons } from "@/lib/typingData";

function playKeyTone(isError: boolean) {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = isError ? "sawtooth" : "sine";
    osc.frequency.setValueAtTime(isError ? 190 : 540, ctx.currentTime);
    gain.gain.setValueAtTime(isError ? 0.06 : 0.035, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (isError ? 0.12 : 0.05));
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + (isError ? 0.12 : 0.05));
    setTimeout(() => ctx.close().catch(() => {}), 200);
  } catch {
    // Ignore audio errors
  }
}

function TypingTutorContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type") as TutorType | null;

  const [tutorType, setTutorType] = useState<TutorType>("english");
  const [englishLevel, setEnglishLevel] = useState<"beginner" | "advance">("beginner");
  const [activeChapter, setActiveChapter] = useState<TutorChapter>(BEGINNER_CHAPTERS[0]);
  const [currentLessonTitle, setCurrentLessonTitle] = useState<string>(tutorLessons.krutidev[0]);
  const [hindiPrompt, setHindiPrompt] = useState<string>("ो े ् ि ु प र क त च ट ा स द फ ग ह ज क ल");

  const [tutorInput, setTutorInput] = useState<string>("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [wrongKey, setWrongKey] = useState<string | null>(null);
  const [wrongAttempt, setWrongAttempt] = useState<boolean>(false);
  const [errorCount, setErrorCount] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [completedIds, setCompletedIds] = useState<Record<string, boolean>>({});

  // Advance mode state
  const [candidateName, setCandidateName] = useState<string>("");
  const [selectedMinutes, setSelectedMinutes] = useState<number>(2);
  const [timeLeft, setTimeLeft] = useState<number>(120);
  const [advanceStarted, setAdvanceStarted] = useState<boolean>(false);
  const [advanceFinished, setAdvanceFinished] = useState<boolean>(false);

  const isAdvanceMode = tutorType === "english" && englishLevel === "advance";

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const activeCharRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const resolvedType: TutorType | null =
      typeParam && ["english", "krutidev", "mangal"].includes(typeParam)
        ? typeParam
        : pathname.includes("HindiMangal")
        ? "mangal"
        : pathname.includes("HindiKrutiDev")
        ? "krutidev"
        : pathname.includes("English-Typing")
        ? "english"
        : null;

    if (resolvedType) {
      setTutorType(resolvedType);
      setTutorInput("");
      setStartTime(null);
      setErrorCount(0);
      setWrongKey(null);
      if (resolvedType === "krutidev") {
        setActiveChapter(KRUTIDEV_CHAPTERS[0]);
      } else if (resolvedType === "mangal") {
        setActiveChapter(MANGAL_CHAPTERS[0]);
      } else {
        setActiveChapter(englishLevel === "beginner" ? BEGINNER_CHAPTERS[0] : ADVANCE_CHAPTERS[0]);
      }
    }
  }, [typeParam, pathname]);

  const activeText = activeChapter.text;

  useEffect(() => {
    activeCharRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [tutorInput.length]);

  useEffect(() => {
    if (!isAdvanceMode) {
      inputRef.current?.focus();
    }
  }, [isAdvanceMode, activeChapter.id]);

  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFullscreen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isFullscreen]);

  useEffect(() => {
    if (tutorType !== "english" || englishLevel !== "advance" || !advanceStarted || advanceFinished) {
      return;
    }
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setAdvanceFinished(true);
          setAdvanceStarted(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [tutorType, englishLevel, advanceStarted, advanceFinished]);

  const resetPractice = (newDurationMins = selectedMinutes) => {
    setTutorInput("");
    setStartTime(null);
    setErrorCount(0);
    setWrongKey(null);
    setAdvanceStarted(false);
    setAdvanceFinished(false);
    setTimeLeft(newDurationMins * 60);
    setTimeout(() => inputRef.current?.focus(), 30);
  };

  const handleSelectChapter = (chapter: TutorChapter) => {
    setActiveChapter(chapter);
    resetPractice();
  };

  const handleInputChange = (val: string) => {
    if (tutorType === "english" && englishLevel === "advance") {
      if (advanceFinished) return;
      if (!advanceStarted) {
        setAdvanceStarted(true);
      }
    }

    if (!startTime && val.length > 0) {
      setStartTime(Date.now());
    }

    if (val.length > tutorInput.length) {
      const idx = val.length - 1;
      const typedChar = val[idx];
      const expectedChar = activeText[idx];
      const isWrong = expectedChar !== undefined && typedChar !== expectedChar;
      if (soundEnabled) playKeyTone(isWrong);
      if (isWrong) {
        setErrorCount((prev) => prev + 1);
        setWrongKey(typedChar);
        setTimeout(() => setWrongKey(null), 260);
        if (!isAdvanceMode) {
          setWrongAttempt(true);
          setTimeout(() => setWrongAttempt(false), 320);
          return;
        }
      } else {
        setWrongAttempt(false);
      }
    }

    if (val.length >= activeText.length) {
      setTutorInput(val.slice(0, activeText.length));
      if (tutorType === "english") {
        setCompletedIds((prev) => ({ ...prev, [activeChapter.id]: true }));
        if (englishLevel === "advance") {
          setAdvanceFinished(true);
          setAdvanceStarted(false);
        }
      }
    } else {
      setTutorInput(val);
    }
  };

  const stats = useMemo(() => {
    const typedLen = tutorInput.length;
    let correct = 0;
    for (let i = 0; i < typedLen; i++) {
      if (tutorInput[i] === activeText[i]) correct++;
    }
    const accuracy = typedLen > 0 ? Math.round((correct / typedLen) * 100) : 100;
    const elapsedMinutes =
      tutorType === "english" && englishLevel === "advance"
        ? Math.max(1 / 60, (selectedMinutes * 60 - timeLeft) / 60)
        : startTime
        ? Math.max(1 / 60, (Date.now() - startTime) / 60000)
        : 0;
    const wpm = elapsedMinutes > 0 && typedLen > 0 ? Math.round(correct / 5 / elapsedMinutes) : 0;
    const progress = Math.min(100, Math.round((typedLen / Math.max(1, activeText.length)) * 100));
    return { wpm, accuracy, progress, correct };
  }, [tutorInput, activeText, startTime, tutorType, englishLevel, selectedMinutes, timeLeft]);

  const chaptersList =
    tutorType === "krutidev"
      ? KRUTIDEV_CHAPTERS
      : tutorType === "mangal"
      ? MANGAL_CHAPTERS
      : englishLevel === "beginner"
      ? BEGINNER_CHAPTERS
      : ADVANCE_CHAPTERS;
  const targetChar = activeText[tutorInput.length] || " ";

  return (
    <section className="space-y-6">
      <div
        className={
          isFullscreen
            ? "fixed inset-0 z-50 overflow-y-auto bg-slate-50 p-3 sm:p-5"
            : "overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md"
        }
      >
        <div className={isFullscreen ? "mx-auto max-w-7xl space-y-4" : "p-3 sm:p-5 space-y-4 bg-slate-50/60"}>
          {/* Mode Switcher + Sound & Fullscreen Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-2.5 shadow-xs">
            {tutorType === "english" ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEnglishLevel("beginner");
                    setActiveChapter(BEGINNER_CHAPTERS[0]);
                    resetPractice();
                  }}
                  className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold transition ${
                    englishLevel === "beginner"
                      ? "bg-blue-700 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  <i className="fa-solid fa-seedling mr-1.5"></i>Beginner Chapters
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEnglishLevel("advance");
                    setActiveChapter(ADVANCE_CHAPTERS[0]);
                    resetPractice();
                  }}
                  className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold transition ${
                    englishLevel === "advance"
                      ? "bg-blue-700 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  <i className="fa-solid fa-bolt mr-1.5"></i>Advance Chapters
                </button>
              </div>
            ) : (
              <div className="px-2 text-xs sm:text-sm font-extrabold text-slate-800">
                {tutorType === "krutidev" ? "Hindi (KrutiDev Font) Typing" : "Hindi (Mangal Font) Typing"}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <span className="hidden md:inline text-xs font-bold text-slate-600 mr-1">
                {activeChapter.subtitle}
              </span>
              <button
                type="button"
                onClick={() => setSoundEnabled((s) => !s)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold border transition ${
                  soundEnabled
                    ? "bg-cyan-50 text-cyan-800 border-cyan-200"
                    : "bg-slate-100 text-slate-500 border-slate-200"
                }`}
              >
                <i className={`fa-solid ${soundEnabled ? "fa-volume-high" : "fa-volume-xmark"}`}></i>
                <span>{soundEnabled ? "Sound On" : "Sound Off"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsFullscreen((prev) => !prev);
                  setTimeout(() => inputRef.current?.focus(), 40);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold border transition ${
                  isFullscreen
                    ? "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
                    : "bg-slate-900 text-white border-slate-900 hover:bg-blue-700 hover:border-blue-700"
                }`}
                title={isFullscreen ? "Exit Full Screen (Esc)" : "Full Screen Typing Mode"}
              >
                <i className={`fa-solid ${isFullscreen ? "fa-compress" : "fa-expand"}`}></i>
                <span>{isFullscreen ? "Exit Full Screen" : "Full Screen"}</span>
              </button>
            </div>
          </div>

          {/* Main Workspace: Left Chapter Sidebar + Right Typing Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Chapter Sidebar */}
            <aside className="lg:col-span-3 space-y-1.5 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xs">
              <p className="px-2 py-1 text-[11px] font-black uppercase tracking-wider text-slate-400">
                Select Chapter
              </p>
              {chaptersList.map((chapter, idx) => {
                const isActive = activeChapter.id === chapter.id;
                const isDone = Boolean(completedIds[chapter.id]);
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => handleSelectChapter(chapter)}
                    className={`group w-full flex items-center justify-between gap-2 text-left px-3 py-2.5 rounded-xl text-xs sm:text-[13px] font-bold transition-all duration-200 ease-out active:scale-[0.98] ${
                      isActive
                        ? "bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 text-white shadow-md ring-2 ring-blue-300/80 translate-x-1"
                        : "bg-slate-50 text-slate-700 border border-slate-200/80 hover:bg-blue-50 hover:text-blue-800 hover:border-blue-300 hover:translate-x-1"
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-black transition-colors duration-200 ${
                          isActive
                            ? "bg-amber-400 text-slate-950 shadow-xs"
                            : "bg-white text-slate-500 border border-slate-200 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="truncate">{chapter.title}</span>
                    </span>
                    {isDone ? (
                      <i className="fa-solid fa-circle-check text-emerald-400 text-xs shrink-0"></i>
                    ) : (
                      <i
                        className={`fa-solid fa-chevron-right text-[10px] shrink-0 transition-transform duration-200 ${
                          isActive
                            ? "text-amber-300 translate-x-0.5"
                            : "text-slate-300 group-hover:text-blue-500 group-hover:translate-x-0.5"
                        }`}
                      ></i>
                    )}
                  </button>
                );
              })}
            </aside>

            {/* Right Typing Stage */}
            <div className="lg:col-span-9 space-y-4">
              {/* Advance Mode Controls (Select Time, Name, START TEST) */}
              {isAdvanceMode && (
                <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
                  <select
                    aria-label="Select Time in Minutes"
                    value={selectedMinutes}
                    onChange={(e) => {
                      const mins = Number(e.target.value);
                      setSelectedMinutes(mins);
                      resetPractice(mins);
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 focus:border-blue-600 focus:outline-none"
                  >
                    <option value={1}>Select Time(In Min): 1 Min</option>
                    <option value={2}>Select Time(In Min): 2 Min</option>
                    <option value={3}>Select Time(In Min): 3 Min</option>
                    <option value={5}>Select Time(In Min): 5 Min</option>
                    <option value={10}>Select Time(In Min): 10 Min</option>
                    <option value={15}>Select Time(In Min): 15 Min</option>
                  </select>
                  <input
                    type="text"
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                    placeholder="Enter Your Name"
                    className="flex-1 min-w-[160px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800 focus:border-blue-600 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      resetPractice(selectedMinutes);
                      setAdvanceStarted(true);
                      setStartTime(Date.now());
                      setTimeout(() => inputRef.current?.focus(), 30);
                    }}
                    className="rounded-lg bg-[#334e68] hover:bg-[#243b53] px-4 py-2 text-xs sm:text-sm font-black uppercase tracking-wide text-white shadow-sm transition"
                  >
                    {advanceStarted ? "Restart Test" : "Start Test"}
                  </button>
                  <span className="ml-auto rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-sm font-black text-amber-300">
                    {formatTime(timeLeft)}
                  </span>
                </div>
              )}

              {/* Live Stats Cards + Restart */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                <div className="rounded-xl border border-blue-100 bg-white px-3 py-2 shadow-xs">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Speed</p>
                  <p className="text-lg font-black text-blue-700">{stats.wpm} <span className="text-xs font-bold">WPM</span></p>
                </div>
                <div className="rounded-xl border border-emerald-100 bg-white px-3 py-2 shadow-xs">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Accuracy</p>
                  <p className="text-lg font-black text-emerald-600">{stats.accuracy}%</p>
                </div>
                <div className="rounded-xl border border-red-100 bg-white px-3 py-2 shadow-xs">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Errors</p>
                  <p className="text-lg font-black text-red-600">{errorCount}</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-xs">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Progress</p>
                  <p className="text-lg font-black text-slate-800">{stats.progress}%</p>
                </div>
                <button
                  type="button"
                  onClick={() => resetPractice()}
                  className="col-span-2 sm:col-span-1 flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm py-2 px-3 shadow-xs transition"
                >
                  <i className="fa-solid fa-rotate-left"></i>
                  <span>Restart</span>
                </button>
              </div>

              {/* Prompt Box with Progress Bar */}
              <div
                onClick={() => inputRef.current?.focus()}
                className={`relative cursor-text overflow-hidden rounded-2xl border-2 bg-white shadow-sm transition-all ${
                  isFocused ? "border-blue-500 ring-4 ring-blue-500/15" : "border-slate-200"
                }`}
              >
                <div className="h-1.5 w-full bg-slate-100">
                  <div
                    className="h-full bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 transition-all duration-150"
                    style={{ width: `${stats.progress}%` }}
                  />
                </div>
                <div className={`p-4 sm:p-5 ${isAdvanceMode ? "h-60 sm:h-72" : "h-36 sm:h-40"} overflow-y-auto whitespace-pre-wrap font-sans text-lg sm:text-[22px] leading-relaxed tracking-wide select-none`}>
                  {activeText.split("").map((ch, idx) => {
                    const isCurrent = idx === tutorInput.length;
                    let cls = "text-slate-700";
                    if (idx < tutorInput.length) {
                      cls =
                        tutorInput[idx] === ch
                          ? "text-emerald-700 bg-emerald-50 rounded-sm"
                          : "text-red-700 bg-red-100 font-bold rounded-sm underline decoration-red-500";
                    } else if (isCurrent) {
                      cls = wrongAttempt
                        ? "bg-red-600 text-white font-bold rounded px-0.5 shadow-sm ring-2 ring-red-300 animate-pulse"
                        : "bg-blue-600 text-white font-bold rounded px-0.5 shadow-sm ring-2 ring-cyan-300";
                    }
                    return (
                      <span key={idx} ref={isCurrent ? activeCharRef : null} className={cls}>
                        {ch}
                      </span>
                    );
                  })}
                </div>
                {!isFocused && tutorInput.length === 0 && (
                  <div className="pointer-events-none absolute bottom-2.5 right-3 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-blue-700 border border-blue-200">
                    Click here &amp; start typing
                  </div>
                )}
                {!isAdvanceMode && (
                  <textarea
                    ref={inputRef}
                    value={tutorInput}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    onChange={(e) => handleInputChange(e.target.value)}
                    aria-label="Type the highlighted lesson text"
                    spellCheck={false}
                    autoCapitalize="off"
                    autoCorrect="off"
                    className="sr-only"
                  />
                )}
              </div>

              {/* Typing Input Box (Advance mode only) */}
              {isAdvanceMode && (
                <textarea
                  ref={inputRef}
                  value={tutorInput}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  onChange={(e) => handleInputChange(e.target.value)}
                  disabled={!advanceStarted || advanceFinished}
                  placeholder={
                    advanceStarted
                      ? "Please type highlighted word here..."
                      : "Click START TEST above to begin typing..."
                  }
                  rows={3}
                  spellCheck={false}
                  autoCapitalize="off"
                  autoCorrect="off"
                  className={`w-full rounded-xl border-2 border-slate-300 px-4 py-2.5 font-mono text-sm sm:text-base text-slate-800 focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 focus:outline-none ${
                    !advanceStarted ? "bg-slate-100 cursor-not-allowed" : "bg-white"
                  }`}
                />
              )}

              {/* Advance Mode Result Card */}
              {tutorType === "english" && englishLevel === "advance" && advanceFinished && (
                <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
                  <div>
                    <p className="text-xs font-black uppercase tracking-wider text-emerald-700">
                      Practice Result
                    </p>
                    <p className="text-base font-black text-slate-900">
                      {candidateName.trim() || "Candidate"} — {activeChapter.title}
                    </p>
                  </div>
                  <div className="flex items-center gap-5 text-sm font-bold text-slate-800">
                    <span>Speed: <strong className="text-blue-700">{stats.wpm} WPM</strong></span>
                    <span>Accuracy: <strong className="text-emerald-700">{stats.accuracy}%</strong></span>
                    <span>Errors: <strong className="text-red-600">{errorCount}</strong></span>
                  </div>
                </div>
              )}

              {/* Dark Keyboard + Real Hand Overlays (Beginner & Hindi Tutor modes) */}
              {!isAdvanceMode && (
                <AnimatedKeyboardHands
                  targetChar={targetChar}
                  keyboardMode={tutorType}
                  variant="overlay"
                  wrongKey={wrongKey}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Tutorial Video Card */}
      <EnglishTypingTutorialCard />

      {/* Exact Original Ranking / SEO Content */}
      <EnglishTutorArticle />
    </section>
  );
}

export default function TypingTutorPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-500">Loading Typing Tutor...</div>}>
      <TypingTutorContent />
    </Suspense>
  );
}
