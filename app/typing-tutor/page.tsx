"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import AnimatedKeyboardHands from "@/components/typing/AnimatedKeyboardHands";
import EnglishTypingTutorialCard from "@/components/typing/EnglishTypingTutorialCard";
import EnglishTutorArticle from "@/components/typing/EnglishTutorArticle";
import { ADVANCE_CHAPTERS, BEGINNER_CHAPTERS, TutorChapter } from "@/lib/englishTutorChapters";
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
  const [errorCount, setErrorCount] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [completedIds, setCompletedIds] = useState<Record<string, boolean>>({});

  // Advance mode state
  const [candidateName, setCandidateName] = useState<string>("");
  const [selectedMinutes, setSelectedMinutes] = useState<number>(2);
  const [timeLeft, setTimeLeft] = useState<number>(120);
  const [advanceStarted, setAdvanceStarted] = useState<boolean>(false);
  const [advanceFinished, setAdvanceFinished] = useState<boolean>(false);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const activeCharRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (typeParam && ["english", "krutidev", "mangal"].includes(typeParam)) {
      setTutorType(typeParam);
      if (typeParam !== "english") {
        setCurrentLessonTitle(tutorLessons[typeParam][0]);
        setHindiPrompt(
          typeParam === "mangal"
            ? "ो े ् ि ु प र क त च ट ा स द फ ग ह ज क ल"
            : "asdf jkl; asdf jkl; fdsa ;lkj asdf jkl;"
        );
      }
    }
  }, [typeParam]);

  const activeText = tutorType === "english" ? activeChapter.text : hindiPrompt;

  useEffect(() => {
    activeCharRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [tutorInput.length]);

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

  const chaptersList = englishLevel === "beginner" ? BEGINNER_CHAPTERS : ADVANCE_CHAPTERS;
  const targetChar = activeText[tutorInput.length] || " ";

  return (
    <section className="space-y-6">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
        {/* Top Royal Blue Interactive Header */}
        <div className="bg-gradient-to-r from-[#0f172a] via-[#1e3a8a] to-[#1d4ed8] px-4 py-4 sm:px-6 sm:py-5 text-white">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-300 ring-1 ring-amber-400/40">
                  <i className="fa-solid fa-hand"></i> Virtual Hand Guide
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-cyan-400/20 px-2.5 py-0.5 text-[11px] font-extrabold text-cyan-200 ring-1 ring-cyan-400/40">
                  100% Free
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight">
                {tutorType === "english"
                  ? "English Typing Tutor"
                  : tutorType === "krutidev"
                  ? "KrutiDev Hindi Typing Tutor"
                  : "Mangal Inscript Typing Tutor"}
              </h1>
              <p className="text-xs sm:text-sm text-blue-100/90">
                Keep your eyes on the screen and follow the glowing cyan finger guide.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(["english", "krutidev", "mangal"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setTutorType(type);
                    if (type !== "english") {
                      setCurrentLessonTitle(tutorLessons[type][0]);
                    }
                    resetPractice();
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    tutorType === type
                      ? "bg-amber-400 text-slate-950 shadow-md"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {type === "english" ? "English Tutor" : type === "krutidev" ? "KrutiDev Hindi" : "Mangal Inscript"}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-5 bg-slate-50/60">
          {/* Beginner / Advance Switcher + Sound Toggle */}
          {tutorType === "english" && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-2.5 shadow-xs">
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

              <div className="flex items-center gap-3">
                <span className="hidden md:inline text-xs font-bold text-slate-600">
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
              </div>
            </div>
          )}

          {/* Main Workspace: Left Chapter Sidebar + Right Typing Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Chapter Sidebar */}
            <aside className="lg:col-span-3 space-y-1.5 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xs">
              <p className="px-2 py-1 text-[11px] font-black uppercase tracking-wider text-slate-400">
                Select Chapter
              </p>
              {tutorType === "english"
                ? chaptersList.map((chapter, idx) => {
                    const isActive = activeChapter.id === chapter.id;
                    const isDone = Boolean(completedIds[chapter.id]);
                    return (
                      <button
                        key={chapter.id}
                        type="button"
                        onClick={() => handleSelectChapter(chapter)}
                        className={`w-full flex items-center justify-between gap-2 text-left px-3 py-2.5 rounded-xl text-xs sm:text-[13px] font-bold transition-all ${
                          isActive
                            ? "bg-gradient-to-r from-blue-700 to-indigo-700 text-white shadow-md ring-2 ring-blue-300"
                            : "bg-slate-900 text-slate-100 hover:bg-slate-800"
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-black ${
                              isActive ? "bg-amber-400 text-slate-950" : "bg-white/10 text-slate-300"
                            }`}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="truncate">{chapter.title}</span>
                        </span>
                        {isDone && (
                          <i className="fa-solid fa-circle-check text-emerald-400 text-xs shrink-0"></i>
                        )}
                      </button>
                    );
                  })
                : tutorLessons[tutorType].map((lesson, idx) => {
                    const isActive = currentLessonTitle === lesson;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setCurrentLessonTitle(lesson);
                          setHindiPrompt(
                            lesson.includes("Home")
                              ? "asdf jkl; asdf jkl; asdf jkl;"
                              : lesson.includes("Top")
                              ? "qwer uiop qwer uiop qwer uiop"
                              : "asdf jkl; qwer uiop zxcv bnm,"
                          );
                          resetPractice();
                        }}
                        className={`w-full text-left px-3 py-2.5 rounded-xl text-xs sm:text-[13px] font-bold transition-all ${
                          isActive
                            ? "bg-gradient-to-r from-blue-700 to-indigo-700 text-white shadow-md"
                            : "bg-slate-900 text-slate-100 hover:bg-slate-800"
                        }`}
                      >
                        {lesson}
                      </button>
                    );
                  })}
            </aside>

            {/* Right Typing Stage */}
            <div className="lg:col-span-9 space-y-4">
              {/* Advance Mode Controls */}
              {tutorType === "english" && englishLevel === "advance" && (
                <div className="flex flex-wrap items-center gap-3 rounded-xl border border-blue-200 bg-blue-50/80 p-3">
                  <input
                    type="text"
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                    placeholder="Enter your name"
                    className="flex-1 min-w-[160px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-800 focus:border-blue-600 focus:outline-none"
                  />
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-700">Time:</span>
                    {[1, 2, 5, 10].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          setSelectedMinutes(m);
                          resetPractice(m);
                        }}
                        className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                          selectedMinutes === m
                            ? "bg-blue-700 text-white shadow-xs"
                            : "bg-white text-slate-700 border border-slate-300 hover:bg-slate-100"
                        }`}
                      >
                        {m}m
                      </button>
                    ))}
                  </div>
                  <span className="ml-auto rounded-lg bg-slate-900 px-3 py-1 font-mono text-sm font-black text-amber-300">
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
                <div className="p-4 sm:p-5 h-36 sm:h-40 overflow-y-auto font-sans text-lg sm:text-[22px] leading-relaxed tracking-wide select-none">
                  {activeText.split("").map((ch, idx) => {
                    const isCurrent = idx === tutorInput.length;
                    let cls = "text-slate-700";
                    if (idx < tutorInput.length) {
                      cls =
                        tutorInput[idx] === ch
                          ? "text-emerald-700 bg-emerald-50 rounded-sm"
                          : "text-red-700 bg-red-100 font-bold rounded-sm underline decoration-red-500";
                    } else if (isCurrent) {
                      cls = "bg-blue-600 text-white font-bold rounded px-0.5 shadow-sm ring-2 ring-cyan-300";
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
              </div>

              {/* Typing Input Bar */}
              <textarea
                ref={inputRef}
                value={tutorInput}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                onChange={(e) => handleInputChange(e.target.value)}
                placeholder="Click here or on the text box above and type..."
                rows={1}
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
                className="w-full rounded-xl border-2 border-slate-300 bg-white px-4 py-2.5 font-mono text-sm sm:text-base text-slate-800 focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
              />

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

              {/* Dark Keyboard + Anatomical Overlaid Hands */}
              <AnimatedKeyboardHands
                targetChar={targetChar}
                keyboardMode={tutorType}
                variant="overlay"
                wrongKey={wrongKey}
              />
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
