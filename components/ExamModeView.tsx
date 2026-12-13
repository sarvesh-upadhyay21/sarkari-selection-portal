"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { examPatterns, type ExamPattern } from "@/lib/typingData";

const POPULAR_EXAMS = [
  "AHC",
  "AIIMS",
  "APHC",
  "BSF",
  "Delhi Police",
  "DHC",
  "PHHC",
  "RSSB",
  "SCI",
  "SSC CGL",
  "SSC CHSL",
  "UP Police",
  "UPSSSC",
];

const EXAM_CATEGORIES = [
  { key: "central", label: "Central Government" },
  { key: "railway", label: "Railway / RRB" },
  { key: "court", label: "High Courts & Judiciary" },
  { key: "state", label: "State Government" },
  { key: "institute", label: "Government Institutes" },
  { key: "police", label: "Police & Paramilitary" },
];

const LANGUAGES = [
  { id: "english", label: "English", layout: "QWERTY Standard" },
  { id: "hindi-krutidev", label: "Hindi - Krutidev", layout: "Remington (KrutiDev 010)" },
  { id: "hindi-inscript", label: "Hindi - Inscript", layout: "Mangal Inscript" },
  { id: "hindi-remington", label: "Hindi - Remington Gail", layout: "Mangal Remington Gail" },
];

const PASSAGES = [
  {
    id: "ayodhya",
    title: "अयोध्या के भूपति",
    lang: "hindi",
    text: "अयोध्या के भूपति श्री दशरथ के ज्येष्ठ पुत्र श्री राम चन्द्र जी ने रावण से घमासान युद्ध में उसकी नाभि में अमृत का भेद ज्ञात हो जाने पर झटपट रथ पर चढ़कर अपने प्रचण्ड बाणों की उसकी नाभि पर ऐसा प्रहार किया जिससे कुछ ही क्षणों में उसके प्राण पखेरू हो गये। ऋषियों का कहना है कि ऐसा विद्वान मनुष्य अर्थात् रावण की प्रकृति वाला व्यक्ति कभी सफल नहीं हो सकता इसलिए मनुष्य को कभी घमण्ड नहीं करना चाहिए। श्री राम के साहस और धैर्य की कहानियाँ सदियों से सुनाई जाती रही हैं। अयोध्या की गलियों में लोग उनकी वीरता का गुणगान करते नहीं थकते। उन्होंने न केवल अपने परिवार का मान बढ़ाया, बल्कि समस्त मानव जाति के लिए एक आदर्श प्रस्तुत किया। उनके चरित्र में प्रेम, कर्तव्य और त्याग का समावेश है। रामायण के इस अद्भुत कथा ने हमें सिखाया कि सच्चाई और न्याय के पथ पर चलना ही जीवन का सबसे बड़ा धर्म है।",
  },
  {
    id: "hindi-vistar",
    title: "हिंदी भाषा का विस्तार",
    lang: "hindi",
    text: "हिंदी भारत की राजभाषा और जन-जन की संपर्क भाषा है। डिजिटल युग में हिंदी टाइपिंग का महत्व सरकारी कार्यालयों, न्यायालयों और प्रशासनिक सेवाओं में निरंतर बढ़ रहा है। मंगल इनस्क्रिप्ट, रेमिंगटन गेल और कृतिदेव फॉन्ट के माध्यम से प्रतिदिन लाखों विद्यार्थी अपनी गति और शुद्धता का अभ्यास करते हैं। नियमित अभ्यास से न केवल टाइपिंग की गति बढ़ती है बल्कि आत्मविश्वास भी सुदृढ़ होता है।",
  },
  {
    id: "my-name-is-khan",
    title: "My Name is Khan",
    lang: "english",
    text: "Government typing and computer skill tests evaluate both speed and accuracy under timed conditions. Candidates appearing for SSC CHSL, Delhi High Court, RRB NTPC, and State Clerk examinations must practice structured passages daily. Maintaining a steady rhythm, minimizing backspace usage, and keeping your eyes on the reference text are the most effective habits for clearing any official skill test with confidence.",
  },
  {
    id: "digital-india",
    title: "Digital India & Governance",
    lang: "english",
    text: "Digital governance has transformed public service delivery across India. From online recruitment portals to instant admit cards and transparent result declarations, technology empowers millions of aspirants every day. Accurate data entry and fast keyboard proficiency remain essential skills for modern administrative assistants, court clerks, and secretarial staff.",
  },
];

function getDeterministicCount(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 31 + id.charCodeAt(i)) % 50000;
  }
  return 555 + (hash % 45000);
}

export default function ExamModeView() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [catSearch, setCatSearch] = useState("");
  const [catDropdownOpen, setCatDropdownOpen] = useState(false);
  const [sortBy, setSortBy] = useState<"relevance" | "duration" | "title">("relevance");
  const [popularFilter, setPopularFilter] = useState<string>("");
  const [showAll, setShowAll] = useState(true);

  // Setup modal state
  const [setupExam, setSetupExam] = useState<ExamPattern | null>(null);
  const [selectedLang, setSelectedLang] = useState<string>("hindi-krutidev");
  const [selectedPassageId, setSelectedPassageId] = useState<string>("ayodhya");

  // Active exam simulator state
  const [activeExam, setActiveExam] = useState<ExamPattern | null>(null);
  const [typedText, setTypedText] = useState("");
  const [timeLeft, setTimeLeft] = useState(600);
  const [backspaceCount, setBackspaceCount] = useState(0);
  const [showStats, setShowStats] = useState(true);
  const [submittedResult, setSubmittedResult] = useState<{
    wpm: number;
    accuracy: number;
    keystrokesTyped: number;
    wordErrors: number;
    backspaces: number;
  } | null>(null);

  useEffect(() => {
    if (!activeExam || submittedResult) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [activeExam, submittedResult]);

  const filteredPatterns = useMemo(() => {
    const q = (popularFilter || search).trim().toLowerCase();
    const list = examPatterns.filter((pattern) => {
      const catMatch = selectedCategory === "all" || pattern.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        pattern.name.toLowerCase().includes(q) ||
        pattern.language.toLowerCase().includes(q) ||
        pattern.note.toLowerCase().includes(q)
      );
    });

    if (sortBy === "duration") {
      return [...list].sort((a, b) => a.duration - b.duration);
    }
    if (sortBy === "title") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [search, popularFilter, selectedCategory, sortBy]);

  const visiblePatterns = showAll ? filteredPatterns : filteredPatterns.slice(0, 16);

  const activePassage = useMemo(
    () => PASSAGES.find((p) => p.id === selectedPassageId) || PASSAGES[0],
    [selectedPassageId]
  );

  const activeLangObj = useMemo(
    () => LANGUAGES.find((l) => l.id === selectedLang) || LANGUAGES[0],
    [selectedLang]
  );

  const startExamSimulator = () => {
    if (!setupExam) return;
    setActiveExam(setupExam);
    setTimeLeft(setupExam.duration * 60);
    setTypedText("");
    setBackspaceCount(0);
    setSubmittedResult(null);
    setSetupExam(null);
  };

  const handleSubmitExam = () => {
    if (!activeExam) return;
    const refWords = activePassage.text.trim().split(/\s+/);
    const typedWords = typedText.trim() ? typedText.trim().split(/\s+/) : [];
    let wordErrors = 0;
    typedWords.forEach((w, idx) => {
      if (w !== refWords[idx]) wordErrors += 1;
    });
    const elapsedMin = Math.max((activeExam.duration * 60 - timeLeft) / 60, 0.25);
    const wpm = Math.round(typedWords.length / elapsedMin);
    const accuracy = typedWords.length
      ? Math.max(0, Math.round(((typedWords.length - wordErrors) / typedWords.length) * 100))
      : 100;
    setSubmittedResult({
      wpm,
      accuracy,
      keystrokesTyped: typedText.length,
      wordErrors,
      backspaces: backspaceCount,
    });
  };

  // Active Exam Simulator View (Screenshot 2)
  if (activeExam) {
    const refWords = activePassage.text.trim().split(/\s+/);
    const typedWords = typedText.trim() ? typedText.trim().split(/\s+/) : [];
    let keyErrors = 0;
    for (let i = 0; i < typedText.length; i += 1) {
      if (typedText[i] !== activePassage.text[i]) keyErrors += 1;
    }
    let wordErrors = 0;
    typedWords.forEach((w, idx) => {
      if (w !== refWords[idx]) wordErrors += 1;
    });
    const mins = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    const secs = String(timeLeft % 60).padStart(2, "0");

    return (
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden">
        {/* Top Blue Header */}
        <div className="bg-blue-600 text-white px-4 py-2.5 flex items-center justify-between">
          <span className="text-xs sm:text-sm font-bold truncate">
            {activeExam.name} — {activePassage.title}
          </span>
          <span className="text-[11px] font-semibold bg-white/15 px-2.5 py-0.5 rounded-full">
            Demo Exam Typing
          </span>
        </div>

        {/* Sub-header with Timer & Candidate */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-700">
            <span className="rounded bg-blue-600 px-2.5 py-1 text-white">
              Keyboard Layout: {activeLangObj.layout}
            </span>
            <span className="rounded bg-blue-100 px-2.5 py-1 text-blue-900">
              Language: {activeLangObj.label}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-black text-slate-900">
              Time left:- <span className="text-blue-700 font-mono">{mins}:{secs}</span>
            </span>
            <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-700">
              <i className="fa-solid fa-user-tie text-blue-700" aria-hidden="true"></i>
              <span>DEMO</span>
            </div>
          </div>
        </div>

        {/* Main Typing Area + Right Stats Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-4 p-4 sm:p-6">
          <div className="space-y-4">
            <div className="h-44 overflow-y-auto rounded-lg border border-slate-300 bg-white p-4 text-sm sm:text-base leading-relaxed text-slate-800 select-none">
              {activePassage.text}
            </div>
            <textarea
              value={typedText}
              onChange={(e) => setTypedText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Backspace") setBackspaceCount((c) => c + 1);
              }}
              disabled={Boolean(submittedResult)}
              placeholder="Start typing the passage above..."
              rows={6}
              className="w-full rounded-lg border border-slate-300 bg-white p-4 text-sm sm:text-base leading-relaxed text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => {
                  setActiveExam(null);
                  setSubmittedResult(null);
                }}
                className="rounded-lg bg-rose-600 hover:bg-rose-700 px-5 py-2 text-xs sm:text-sm font-bold text-white shadow-sm transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmitExam}
                className="rounded-lg bg-blue-600 hover:bg-blue-700 px-6 py-2 text-xs sm:text-sm font-bold text-white shadow-sm transition"
              >
                Submit
              </button>
            </div>
          </div>

          {/* Right Typing Stats Panel */}
          <aside className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5 text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <span className="font-bold text-slate-700">Typing Stats</span>
              <button
                type="button"
                onClick={() => setShowStats((s) => !s)}
                aria-pressed={showStats}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition ${
                  showStats ? "bg-blue-600" : "bg-slate-300"
                }`}
              >
                <span
                  className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition ${
                    showStats ? "translate-x-4.5" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
            {showStats && (
              <div className="space-y-2 text-slate-700 font-semibold">
                <div className="flex justify-between"><span>Keystrokes Count:</span><strong>{activePassage.text.length}</strong></div>
                <div className="flex justify-between"><span>Keystrokes Typed:</span><strong>{typedText.length}</strong></div>
                <div className="flex justify-between"><span>Backspace Count:</span><strong>{backspaceCount}</strong></div>
                <div className="flex justify-between"><span>Keystrokes Error:</span><strong className="text-rose-600">{keyErrors}</strong></div>
                <div className="flex justify-between"><span>Total Word Error:</span><strong className="text-rose-600">{wordErrors}</strong></div>
                <div className="flex justify-between"><span>Total Word Count:</span><strong>{refWords.length}</strong></div>
                <div className="flex justify-between"><span>Typed Word Count:</span><strong>{typedWords.length}</strong></div>
                <div className="flex justify-between"><span>Pending Word Count:</span><strong>{Math.max(0, refWords.length - typedWords.length)}</strong></div>
              </div>
            )}
          </aside>
        </div>

        {/* Result Summary Modal */}
        {submittedResult && (
          <div className="border-t border-slate-200 bg-emerald-50 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-bold text-slate-800">
              <span className="text-emerald-700 font-black">Test Submitted!</span>
              <span>Speed: <strong className="text-blue-700">{submittedResult.wpm} WPM</strong></span>
              <span>Accuracy: <strong className="text-emerald-700">{submittedResult.accuracy}%</strong></span>
              <span>Keystrokes: <strong>{submittedResult.keystrokesTyped}</strong></span>
              <span>Word Errors: <strong className="text-rose-600">{submittedResult.wordErrors}</strong></span>
            </div>
            <button
              type="button"
              onClick={() => {
                setActiveExam(null);
                setSubmittedResult(null);
              }}
              className="rounded-lg bg-blue-700 hover:bg-blue-800 px-4 py-1.5 text-xs font-bold text-white"
            >
              Back to All Exams
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="border-b border-slate-300 pb-3">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900">All Exams</h1>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[240px]">
          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs" aria-hidden="true"></i>
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPopularFilter("");
              }}
              placeholder="Search..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-8 pr-3 text-xs sm:text-sm text-slate-900 outline-none focus:border-blue-600"
            />
          </div>

          {/* Exam Type Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setCatDropdownOpen((v) => !v)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 text-xs font-bold text-slate-800 transition"
            >
              <span>
                {selectedCategory === "all"
                  ? "Exam Type"
                  : EXAM_CATEGORIES.find((c) => c.key === selectedCategory)?.label}
              </span>
              <i className="fa-solid fa-chevron-down text-[10px]" aria-hidden="true"></i>
            </button>
            {catDropdownOpen && (
              <div className="absolute left-0 top-full z-30 mt-1.5 w-60 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                <input
                  type="text"
                  value={catSearch}
                  onChange={(e) => setCatSearch(e.target.value)}
                  placeholder="Search categories..."
                  className="mb-1.5 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("all");
                    setCatDropdownOpen(false);
                  }}
                  className="w-full text-left rounded-md px-2.5 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50"
                >
                  Clear Selection
                </button>
                <div className="mt-1 max-h-48 overflow-y-auto space-y-0.5">
                  {EXAM_CATEGORIES.filter((c) =>
                    c.label.toLowerCase().includes(catSearch.toLowerCase())
                  ).map((cat) => (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat.key);
                        setCatDropdownOpen(false);
                      }}
                      className={`w-full text-left rounded-md px-2.5 py-1.5 text-xs font-semibold ${
                        selectedCategory === cat.key
                          ? "bg-blue-50 text-blue-800 font-bold"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sort Dropdown */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as "relevance" | "duration" | "title")}
          aria-label="Order exams by"
          className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-bold text-white outline-none cursor-pointer"
        >
          <option value="relevance">Order by: Relevance</option>
          <option value="duration">Order by: Duration</option>
          <option value="title">Order by: Title (A-Z)</option>
        </select>
      </div>

      {/* Popular Exams Strip */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <i className="fa-solid fa-tag" aria-hidden="true"></i> POPULAR EXAMS
          </span>
          <button
            type="button"
            onClick={() => {
              setPopularFilter("");
              setSearch("");
              setSelectedCategory("all");
              setShowAll((v) => !v);
            }}
            className="text-blue-700 hover:underline font-extrabold"
          >
            View All ({examPatterns.length})
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {POPULAR_EXAMS.map((tag) => {
            const active = popularFilter === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setPopularFilter(active ? "" : tag)}
                className={`rounded-full border px-3 py-1 text-xs font-bold transition ${
                  active
                    ? "border-blue-700 bg-blue-700 text-white"
                    : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* 61 Exam Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {visiblePatterns.map((pattern) => {
          const attempts = getDeterministicCount(pattern.id);
          return (
            <button
              key={pattern.id}
              type="button"
              onClick={() => router.push(`/exam-typing/${pattern.id}`)}
              className="group flex flex-col justify-between rounded-xl border border-slate-300 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-blue-600 hover:shadow-md"
            >
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {pattern.category} • {pattern.language}
                </div>
                <h2 className="mt-1.5 text-sm font-black text-slate-900 line-clamp-2 group-hover:text-blue-700">
                  {pattern.name}
                </h2>
              </div>
              <div className="mt-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                  <span>{pattern.note || pattern.speed}</span>
                  <span>{pattern.duration}:00 min.</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded bg-slate-900 px-2 py-0.5 text-[11px] font-bold text-white">
                    <i className="fa-solid fa-user text-[9px]" aria-hidden="true"></i>
                    {attempts}
                  </span>
                  <span className="rounded bg-amber-400 px-2 py-0.5 text-[10px] font-black uppercase text-blue-950">
                    RETYPING
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Pre-Test Setup Modal (Screenshots 3 & 4) */}
      {setupExam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                  Exam Typing Setup
                </span>
                <h3 className="text-lg font-black text-slate-900">{setupExam.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSetupExam(null)}
                aria-label="Close setup"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <i className="fa-solid fa-xmark" aria-hidden="true"></i>
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label htmlFor="exam-lang-select" className="block text-xs font-bold text-slate-700 mb-1">
                  Select Language:
                </label>
                <select
                  id="exam-lang-select"
                  value={selectedLang}
                  onChange={(e) => setSelectedLang(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 outline-none focus:border-blue-600"
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang.id} value={lang.id}>
                      {lang.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="exam-passage-select" className="block text-xs font-bold text-slate-700 mb-1">
                  Select Passage:
                </label>
                <select
                  id="exam-passage-select"
                  value={selectedPassageId}
                  onChange={(e) => setSelectedPassageId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 outline-none focus:border-blue-600"
                >
                  {PASSAGES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setSetupExam(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={startExamSimulator}
                className="rounded-lg bg-blue-700 hover:bg-blue-800 px-5 py-2 text-xs font-extrabold text-white shadow-sm"
              >
                Start Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
