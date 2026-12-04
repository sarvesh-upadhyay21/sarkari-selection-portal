"use client";

import React, { useEffect, useRef, useState } from "react";

interface EnemyTank {
  id: number;
  word: string;
  x: number;
  y: number;
  speed: number;
  color: string;
}

interface Explosion {
  id: number;
  x: number;
  y: number;
  createdAt: number;
}

const WORD_BANK = {
  easy: ["CAT", "SUN", "KEY", "JOB", "PEN", "MAP", "FAST", "TYPE", "TEST", "CODE", "BOOK", "DESK", "FILE", "EXAM", "LINE", "HOME"],
  medium: ["TYPING", "RESULT", "SELECT", "PORTAL", "SPEED", "OFFICE", "LETTER", "TARGET", "POLICE", "RAILWAY", "BANKING", "CAREER", "RECORD", "MERIT"],
  hard: ["SELECTION", "ACCURACY", "KEYBOARD", "DOCUMENT", "GOVERNMENT", "EXAMINATION", "CERTIFICATE", "NOTIFICATION", "RECRUITMENT", "CONFIDENCE"],
};

const TANK_COLORS = ["#ef4444", "#f97316", "#a855f7", "#ec4899"];

export default function TankGamePage() {
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("medium");
  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [wave, setWave] = useState(1);
  const [lives, setLives] = useState(5);
  const [combo, setCombo] = useState(0);
  const [typed, setTyped] = useState("");
  const [enemies, setEnemies] = useState<EnemyTank[]>([]);
  const [explosions, setExplosions] = useState<Explosion[]>([]);
  const [laserTarget, setLaserTarget] = useState<{ x: number; y: number } | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem("sarkari_tank_highscore") || "0");
      if (saved > 0) setHighScore(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  const spawnEnemy = (currentWave: number, diff: "easy" | "medium" | "hard"): EnemyTank => {
    const pool = WORD_BANK[diff];
    const word = pool[Math.floor(Math.random() * pool.length)];
    const baseSpeed = diff === "easy" ? 0.35 : diff === "medium" ? 0.48 : 0.6;
    return {
      id: nextIdRef.current++,
      word,
      x: 12 + Math.random() * 76,
      y: 6,
      speed: baseSpeed + currentWave * 0.06,
      color: TANK_COLORS[Math.floor(Math.random() * TANK_COLORS.length)],
    };
  };

  const startGame = () => {
    setScore(0);
    setWave(1);
    setLives(5);
    setCombo(0);
    setTyped("");
    setGameOver(false);
    setExplosions([]);
    setLaserTarget(null);
    setEnemies([spawnEnemy(1, difficulty), { ...spawnEnemy(1, difficulty), y: 18 }]);
    setRunning(true);
    setTimeout(() => inputRef.current?.focus(), 60);
  };

  // Game loop tick
  useEffect(() => {
    if (!running || gameOver) return;

    const tickInterval = setInterval(() => {
      setEnemies((prev) => {
        let breached = 0;
        const moved = prev
          .map((tank) => ({ ...tank, y: tank.y + tank.speed }))
          .filter((tank) => {
            if (tank.y >= 84) {
              breached += 1;
              return false;
            }
            return true;
          });

        if (breached > 0) {
          setCombo(0);
          setLives((l) => {
            const nextLives = Math.max(0, l - breached);
            if (nextLives === 0) {
              setRunning(false);
              setGameOver(true);
            }
            return nextLives;
          });
        }
        return moved;
      });

      setExplosions((prev) => prev.filter((ex) => Date.now() - ex.createdAt < 450));
    }, 80);

    const spawnInterval = setInterval(() => {
      setEnemies((prev) => {
        if (prev.length >= 6) return prev;
        return [...prev, spawnEnemy(wave, difficulty)];
      });
    }, Math.max(1200, 2600 - wave * 180));

    return () => {
      clearInterval(tickInterval);
      clearInterval(spawnInterval);
    };
  }, [running, gameOver, wave, difficulty]);

  // Update high score
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      try {
        localStorage.setItem("sarkari_tank_highscore", String(score));
      } catch {
        // ignore
      }
    }
  }, [score, highScore]);

  const handleType = (val: string) => {
    const clean = val.trim().toUpperCase();
    setTyped(val);
    if (!clean) return;

    const matched = enemies.find((e) => e.word === clean);
    if (matched) {
      setLaserTarget({ x: matched.x, y: matched.y });
      setTimeout(() => setLaserTarget(null), 180);

      setExplosions((prev) => [...prev, { id: Date.now() + Math.random(), x: matched.x, y: matched.y, createdAt: Date.now() }]);
      setEnemies((prev) => {
        const remaining = prev.filter((e) => e.id !== matched.id);
        return remaining.length === 0 ? [...remaining, spawnEnemy(wave, difficulty)] : remaining;
      });

      setCombo((c) => c + 1);
      setScore((s) => {
        const nextScore = s + matched.word.length * 10 + combo * 5;
        setWave(1 + Math.floor(nextScore / 250));
        return nextScore;
      });
      setTyped("");
    }
  };

  const upperTyped = typed.trim().toUpperCase();
  const lockedEnemy = upperTyped ? enemies.find((e) => e.word.startsWith(upperTyped)) : undefined;

  return (
    <section className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-black uppercase text-emerald-800">
              <i className="fa-solid fa-crosshairs"></i> Arcade Typing Game
            </span>
            <h1 className="mt-1 text-2xl font-black text-blue-950 sm:text-3xl">Tank Defender Typing Game</h1>
            <p className="text-xs text-slate-600 sm:text-sm">
              Type the enemy tank words accurately to lock your turret and destroy incoming tanks before they cross your base line!
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(["easy", "medium", "hard"] as const).map((level) => (
              <button
                key={level}
                type="button"
                disabled={running}
                onClick={() => setDifficulty(level)}
                className={`rounded-xl px-3 py-1.5 text-xs font-extrabold uppercase transition ${
                  difficulty === level
                    ? "bg-blue-700 text-white shadow"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-50"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* HUD */}
        <div className="mb-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {[
            { label: "Score", value: score, color: "text-amber-600" },
            { label: "High Score", value: highScore, color: "text-blue-700" },
            { label: "Wave", value: wave, color: "text-purple-700" },
            { label: "Combo", value: `${combo}x`, color: "text-emerald-700" },
            { label: "Base Lives", value: "♥ ".repeat(lives).trim() || "0", color: "text-rose-600" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-center">
              <div className="text-[10px] font-bold uppercase text-slate-500">{stat.label}</div>
              <div className={`mt-0.5 text-base font-black sm:text-lg ${stat.color}`}>{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Battlefield Arena */}
        <div
          onClick={() => inputRef.current?.focus()}
          className="relative h-[360px] w-full overflow-hidden rounded-2xl border-4 border-slate-800 bg-gradient-to-b from-slate-900 via-slate-800 to-emerald-950 shadow-inner sm:h-[410px]"
        >
          {/* Grid lines */}
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          ></div>

          {/* Laser beam */}
          {laserTarget && (
            <svg className="pointer-events-none absolute inset-0 h-full w-full z-10">
              <line
                x1="50%"
                y1="88%"
                x2={`${laserTarget.x}%`}
                y2={`${laserTarget.y}%`}
                stroke="#facc15"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          )}

          {/* Enemy Tanks */}
          {enemies.map((enemy) => {
            const isLocked = lockedEnemy?.id === enemy.id;
            const matchLen = isLocked ? upperTyped.length : 0;
            return (
              <div
                key={enemy.id}
                style={{ left: `${enemy.x}%`, top: `${enemy.y}%`, transform: "translate(-50%, -50%)" }}
                className="absolute z-10 flex flex-col items-center transition-all duration-75"
              >
                <div
                  className={`mb-1 rounded-lg px-2.5 py-0.5 font-mono text-xs font-black tracking-wider shadow-md sm:text-sm ${
                    isLocked ? "bg-amber-300 text-slate-950 ring-2 ring-white" : "bg-slate-950/90 text-white ring-1 ring-white/25"
                  }`}
                >
                  <span className="text-emerald-600">{enemy.word.slice(0, matchLen)}</span>
                  <span>{enemy.word.slice(matchLen)}</span>
                </div>
                <div
                  className="flex h-8 w-11 items-center justify-center rounded-md border-2 border-slate-950 shadow-lg"
                  style={{ backgroundColor: enemy.color }}
                >
                  <i className="fa-solid fa-shield-halved text-xs text-white"></i>
                </div>
              </div>
            );
          })}

          {/* Explosions */}
          {explosions.map((ex) => (
            <div
              key={ex.id}
              style={{ left: `${ex.x}%`, top: `${ex.y}%`, transform: "translate(-50%, -50%)" }}
              className="pointer-events-none absolute z-20 flex h-12 w-12 items-center justify-center rounded-full bg-amber-400/80 text-xl text-rose-700 animate-ping"
            >
              <i className="fa-solid fa-burst"></i>
            </div>
          ))}

          {/* Defense Base Line & Player Tank */}
          <div className="absolute bottom-0 inset-x-0 z-10 flex flex-col items-center border-t-2 border-dashed border-amber-400/60 bg-slate-950/75 py-2.5">
            <div className="flex items-center gap-2 rounded-full bg-blue-700 px-4 py-1 text-xs font-black text-white shadow-lg ring-2 ring-amber-300">
              <i className="fa-solid fa-jet-fighter-up text-amber-300"></i>
              SARKARI DEFENSE TURRET
            </div>
          </div>

          {/* Start / Game Over Overlay */}
          {(!running || gameOver) && (
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-slate-950/85 p-5 text-center backdrop-blur-sm">
              <div className="text-3xl font-black text-amber-400 sm:text-5xl">
                {gameOver ? "BASE BREACHED!" : "TANK DEFENDER"}
              </div>
              <p className="mt-2 max-w-md text-xs text-slate-300 sm:text-sm">
                {gameOver
                  ? `Final Score: ${score} • Wave ${wave} • Best Score: ${highScore}`
                  : "Destroy incoming armored words before they cross your defense line!"}
              </p>
              <button
                type="button"
                onClick={startGame}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-amber-400 px-7 py-3 text-sm font-black text-slate-950 shadow-lg transition hover:bg-amber-300 sm:text-base"
              >
                <i className="fa-solid fa-play"></i> {gameOver ? "Play Again" : "Start Battle"}
              </button>
            </div>
          )}
        </div>

        {/* Typing Input */}
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            ref={inputRef}
            type="text"
            value={typed}
            onChange={(e) => handleType(e.target.value)}
            disabled={!running || gameOver}
            placeholder={running ? "Type enemy tank word here to fire..." : "Press Start Battle above to play"}
            className="w-full rounded-xl border-2 border-blue-200 bg-slate-50 px-4 py-3 font-mono text-base font-bold uppercase text-blue-950 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
          {running && (
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setGameOver(true);
              }}
              className="shrink-0 rounded-xl bg-rose-600 px-5 py-3 text-sm font-extrabold text-white hover:bg-rose-700"
            >
              End Game
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
