"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

const RACE_PASSAGES = [
  "Practice typing daily with calm focus and steady rhythm to achieve top speed and accuracy in every government typing examination.",
  "Fast fingers paired with accurate keystrokes help candidates qualify SSC CHSL, High Court, and Railway typing skill tests effortlessly.",
  "Keep your eyes on the passage, rest fingers lightly on the home row keys, and let consistent muscle memory drive your turbo car forward.",
];

interface BotRacer {
  id: string;
  name: string;
  wpm: number;
  color: string;
  bg: string;
}

const BOTS: BotRacer[] = [
  { id: "bot-1", name: "Rookie Bot", wpm: 26, color: "text-emerald-700", bg: "bg-emerald-500" },
  { id: "bot-2", name: "SSC Aspirant", wpm: 38, color: "text-orange-700", bg: "bg-orange-500" },
  { id: "bot-3", name: "Turbo Master", wpm: 52, color: "text-purple-700", bg: "bg-purple-600" },
];

export default function CarRaceGamePage() {
  const [passageIdx, setPassageIdx] = useState(0);
  const [raceStarted, setRaceStarted] = useState(false);
  const [raceFinished, setRaceFinished] = useState(false);
  const [typed, setTyped] = useState("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [botProgress, setBotProgress] = useState<Record<string, number>>({
    "bot-1": 0,
    "bot-2": 0,
    "bot-3": 0,
  });

  const inputRef = useRef<HTMLInputElement>(null);
  const passage = RACE_PASSAGES[passageIdx];

  const startRace = (nextIdx = passageIdx) => {
    setPassageIdx(nextIdx);
    setTyped("");
    setElapsedSec(0);
    setStartTime(Date.now());
    setBotProgress({ "bot-1": 0, "bot-2": 0, "bot-3": 0 });
    setRaceFinished(false);
    setRaceStarted(true);
    setTimeout(() => inputRef.current?.focus(), 60);
  };

  // Race clock & AI bot movement
  useEffect(() => {
    if (!raceStarted || raceFinished || !startTime) return;
    const timer = setInterval(() => {
      const sec = (Date.now() - startTime) / 1000;
      setElapsedSec(sec);
      setBotProgress(() => {
        const next: Record<string, number> = {};
        for (const bot of BOTS) {
          const charsTyped = (bot.wpm * 5 * sec) / 60;
          next[bot.id] = Math.min(100, (charsTyped / passage.length) * 100);
        }
        return next;
      });
    }, 100);
    return () => clearInterval(timer);
  }, [raceStarted, raceFinished, startTime, passage.length]);

  const stats = useMemo(() => {
    let correct = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === passage[i]) correct++;
    }
    const accuracy = typed.length > 0 ? Math.round((correct / typed.length) * 100) : 100;
    const minutes = Math.max(elapsedSec / 60, 1 / 60);
    const wpm = raceStarted ? Math.round(correct / 5 / minutes) : 0;
    const progress = Math.min(100, Math.round((correct / passage.length) * 100));
    return { correct, accuracy, wpm, progress };
  }, [typed, passage, elapsedSec, raceStarted]);

  const handleInput = (val: string) => {
    if (!raceStarted) {
      startRace(passageIdx);
    }
    setTyped(val);
    if (val === passage) {
      setRaceFinished(true);
    }
  };

  const rankings = useMemo(() => {
    const list = [
      { id: "player", name: "You (Sarkari Racer)", progress: stats.progress, wpm: stats.wpm },
      ...BOTS.map((b) => ({ id: b.id, name: b.name, progress: Math.round(botProgress[b.id] || 0), wpm: b.wpm })),
    ];
    return list.sort((a, b) => b.progress - a.progress);
  }, [stats.progress, stats.wpm, botProgress]);

  const playerRank = rankings.findIndex((r) => r.id === "player") + 1;

  return (
    <section className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-0.5 text-xs font-black uppercase text-amber-900">
              <i className="fa-solid fa-flag-checkered"></i> Speed Race Mode
            </span>
            <h1 className="mt-1 text-2xl font-black text-blue-950 sm:text-3xl">Turbo Car Race Typing Game</h1>
            <p className="text-xs text-slate-600 sm:text-sm">
              Beat AI rival racers to the finish line by typing fast and accurately!
            </p>
          </div>
          <button
            type="button"
            onClick={() => startRace((passageIdx + 1) % RACE_PASSAGES.length)}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-xs font-extrabold text-white shadow hover:bg-blue-800 sm:text-sm"
          >
            <i className="fa-solid fa-rotate-right"></i> {raceStarted ? "New Race Track" : "Start Race"}
          </button>
        </div>

        {/* Speedometer HUD */}
        <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-3 text-center">
            <div className="text-[10px] font-bold uppercase text-slate-500">Live Speed</div>
            <div className="text-2xl font-black text-blue-700">{stats.wpm} WPM</div>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-3 text-center">
            <div className="text-[10px] font-bold uppercase text-slate-500">Accuracy</div>
            <div className="text-2xl font-black text-emerald-700">{stats.accuracy}%</div>
          </div>
          <div className="rounded-xl border border-amber-100 bg-amber-50/70 p-3 text-center">
            <div className="text-[10px] font-bold uppercase text-slate-500">Current Position</div>
            <div className="text-2xl font-black text-amber-600">#{playerRank} of 4</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
            <div className="text-[10px] font-bold uppercase text-slate-500">Track Progress</div>
            <div className="text-2xl font-black text-slate-900">{stats.progress}%</div>
          </div>
        </div>

        {/* 4-Lane Race Track */}
        <div className="mb-5 space-y-2.5 rounded-2xl border-2 border-slate-800 bg-slate-900 p-4 text-white shadow-inner">
          {/* Player Lane */}
          <div className="rounded-xl bg-slate-800/90 p-2.5 ring-1 ring-amber-400/60">
            <div className="mb-1 flex items-center justify-between text-xs font-black">
              <span className="text-amber-300">
                <i className="fa-solid fa-car-side mr-1.5"></i> You (Player)
              </span>
              <span className="text-amber-200">{stats.wpm} WPM • {stats.progress}%</span>
            </div>
            <div className="relative h-6 w-full rounded-full bg-slate-950 px-2">
              <div
                className="absolute top-1/2 -translate-y-1/2 transition-all duration-150"
                style={{ left: `calc(${Math.min(92, stats.progress)}%)` }}
              >
                <span className="inline-flex h-5 items-center gap-1 rounded-full bg-amber-400 px-2 text-[11px] font-black text-slate-950 shadow">
                  <i className="fa-solid fa-car-side"></i>
                </span>
              </div>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-white/40">
                <i className="fa-solid fa-flag-checkered"></i>
              </span>
            </div>
          </div>

          {/* Bot Lanes */}
          {BOTS.map((bot) => {
            const pct = Math.min(100, Math.round(botProgress[bot.id] || 0));
            return (
              <div key={bot.id} className="rounded-xl bg-slate-800/60 p-2.5">
                <div className="mb-1 flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-200">{bot.name}</span>
                  <span className="text-slate-400">{bot.wpm} WPM • {pct}%</span>
                </div>
                <div className="relative h-5 w-full rounded-full bg-slate-950 px-2">
                  <div
                    className="absolute top-1/2 -translate-y-1/2 transition-all duration-150"
                    style={{ left: `calc(${Math.min(92, pct)}%)` }}
                  >
                    <span className={`inline-flex h-4 items-center rounded-full ${bot.bg} px-2 text-[10px] text-white shadow`}>
                      <i className="fa-solid fa-car-side"></i>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Finish Banner */}
        {raceFinished && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-emerald-50 p-4 ring-1 ring-emerald-200">
            <div>
              <div className="text-lg font-black text-emerald-900">
                <i className="fa-solid fa-trophy mr-2 text-amber-500"></i>
                Race Finished! You placed #{playerRank} at {stats.wpm} WPM ({stats.accuracy}% accuracy)
              </div>
            </div>
            <button
              type="button"
              onClick={() => startRace((passageIdx + 1) % RACE_PASSAGES.length)}
              className="rounded-xl bg-emerald-700 px-4 py-2 text-xs font-extrabold text-white hover:bg-emerald-800"
            >
              Race Again →
            </button>
          </div>
        )}

        {/* Passage & Input */}
        <div
          onClick={() => inputRef.current?.focus()}
          className="mb-3 rounded-2xl border-2 border-blue-100 bg-slate-50 p-4 font-sans text-base leading-loose tracking-wide select-none sm:text-lg"
        >
          {passage.split("").map((ch, i) => {
            let cls = "text-slate-600";
            if (i < typed.length) {
              cls = typed[i] === ch ? "text-emerald-700 font-bold bg-emerald-100 rounded-sm" : "text-rose-700 font-bold bg-rose-100 underline";
            } else if (i === typed.length) {
              cls = "bg-amber-300 text-blue-950 font-black rounded px-0.5";
            }
            return (
              <span key={i} className={cls}>
                {ch}
              </span>
            );
          })}
        </div>

        <input
          ref={inputRef}
          type="text"
          value={typed}
          onChange={(e) => handleInput(e.target.value)}
          disabled={raceFinished}
          placeholder="Click here and start typing to accelerate your car..."
          className="w-full rounded-xl border-2 border-blue-300 bg-white px-4 py-3 text-base font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
        />
      </div>
    </section>
  );
}
