"use client";

import React, { useMemo } from "react";

export type FingerId =
  | "L-pinky"
  | "L-ring"
  | "L-middle"
  | "L-index"
  | "L-thumb"
  | "R-thumb"
  | "R-index"
  | "R-middle"
  | "R-ring"
  | "R-pinky";

interface KeyDef {
  id: string;
  label: string;
  shiftLabel?: string;
  hindi?: string;
  finger: FingerId;
  widthClass?: string;
}

const KEY_ROWS: KeyDef[][] = [
  [
    { id: "`", label: "`", shiftLabel: "~", finger: "L-pinky", widthClass: "w-8 sm:w-10" },
    { id: "1", label: "1", shiftLabel: "!", hindi: "१", finger: "L-pinky", widthClass: "w-8 sm:w-10" },
    { id: "2", label: "2", shiftLabel: "@", hindi: "२", finger: "L-ring", widthClass: "w-8 sm:w-10" },
    { id: "3", label: "3", shiftLabel: "#", hindi: "३", finger: "L-middle", widthClass: "w-8 sm:w-10" },
    { id: "4", label: "4", shiftLabel: "$", hindi: "४", finger: "L-index", widthClass: "w-8 sm:w-10" },
    { id: "5", label: "5", shiftLabel: "%", hindi: "५", finger: "L-index", widthClass: "w-8 sm:w-10" },
    { id: "6", label: "6", shiftLabel: "^", hindi: "६", finger: "R-index", widthClass: "w-8 sm:w-10" },
    { id: "7", label: "7", shiftLabel: "&", hindi: "७", finger: "R-index", widthClass: "w-8 sm:w-10" },
    { id: "8", label: "8", shiftLabel: "*", hindi: "८", finger: "R-middle", widthClass: "w-8 sm:w-10" },
    { id: "9", label: "9", shiftLabel: "(", hindi: "९", finger: "R-ring", widthClass: "w-8 sm:w-10" },
    { id: "0", label: "0", shiftLabel: ")", hindi: "०", finger: "R-pinky", widthClass: "w-8 sm:w-10" },
    { id: "-", label: "-", shiftLabel: "_", hindi: "-", finger: "R-pinky", widthClass: "w-8 sm:w-10" },
    { id: "=", label: "=", shiftLabel: "+", hindi: "ृ", finger: "R-pinky", widthClass: "w-8 sm:w-10" },
    { id: "Backspace", label: "⌫", finger: "R-pinky", widthClass: "w-14 sm:w-20" },
  ],
  [
    { id: "Tab", label: "Tab", finger: "L-pinky", widthClass: "w-12 sm:w-16" },
    { id: "q", label: "Q", hindi: "ौ", finger: "L-pinky", widthClass: "w-8 sm:w-10" },
    { id: "w", label: "W", hindi: "ै", finger: "L-ring", widthClass: "w-8 sm:w-10" },
    { id: "e", label: "E", hindi: "ा", finger: "L-middle", widthClass: "w-8 sm:w-10" },
    { id: "r", label: "R", hindi: "ी", finger: "L-index", widthClass: "w-8 sm:w-10" },
    { id: "t", label: "T", hindi: "ू", finger: "L-index", widthClass: "w-8 sm:w-10" },
    { id: "y", label: "Y", hindi: "ब", finger: "R-index", widthClass: "w-8 sm:w-10" },
    { id: "u", label: "U", hindi: "ह", finger: "R-index", widthClass: "w-8 sm:w-10" },
    { id: "i", label: "I", hindi: "ग", finger: "R-middle", widthClass: "w-8 sm:w-10" },
    { id: "o", label: "O", hindi: "द", finger: "R-ring", widthClass: "w-8 sm:w-10" },
    { id: "p", label: "P", hindi: "ज", finger: "R-pinky", widthClass: "w-8 sm:w-10" },
    { id: "[", label: "[", shiftLabel: "{", hindi: "ड", finger: "R-pinky", widthClass: "w-8 sm:w-10" },
    { id: "]", label: "]", shiftLabel: "}", hindi: "़", finger: "R-pinky", widthClass: "w-8 sm:w-10" },
    { id: "\\", label: "\\", shiftLabel: "|", hindi: "ॉ", finger: "R-pinky", widthClass: "w-10 sm:w-14" },
  ],
  [
    { id: "Caps", label: "Caps", finger: "L-pinky", widthClass: "w-14 sm:w-[4.5rem]" },
    { id: "a", label: "A", hindi: "ो", finger: "L-pinky", widthClass: "w-8 sm:w-10" },
    { id: "s", label: "S", hindi: "े", finger: "L-ring", widthClass: "w-8 sm:w-10" },
    { id: "d", label: "D", hindi: "्", finger: "L-middle", widthClass: "w-8 sm:w-10" },
    { id: "f", label: "F", hindi: "ि", finger: "L-index", widthClass: "w-8 sm:w-10" },
    { id: "g", label: "G", hindi: "ु", finger: "L-index", widthClass: "w-8 sm:w-10" },
    { id: "h", label: "H", hindi: "प", finger: "R-index", widthClass: "w-8 sm:w-10" },
    { id: "j", label: "J", hindi: "र", finger: "R-index", widthClass: "w-8 sm:w-10" },
    { id: "k", label: "K", hindi: "क", finger: "R-middle", widthClass: "w-8 sm:w-10" },
    { id: "l", label: "L", hindi: "त", finger: "R-ring", widthClass: "w-8 sm:w-10" },
    { id: ";", label: ";", shiftLabel: ":", hindi: "च", finger: "R-pinky", widthClass: "w-8 sm:w-10" },
    { id: "'", label: "'", shiftLabel: '"', hindi: "ट", finger: "R-pinky", widthClass: "w-8 sm:w-10" },
    { id: "Enter", label: "Enter", finger: "R-pinky", widthClass: "w-16 sm:w-[5.5rem]" },
  ],
  [
    { id: "LShift", label: "Shift", finger: "L-pinky", widthClass: "w-16 sm:w-[5.5rem]" },
    { id: "z", label: "Z", hindi: "ॆ", finger: "L-pinky", widthClass: "w-8 sm:w-10" },
    { id: "x", label: "X", hindi: "ं", finger: "L-ring", widthClass: "w-8 sm:w-10" },
    { id: "c", label: "C", hindi: "म", finger: "L-middle", widthClass: "w-8 sm:w-10" },
    { id: "v", label: "V", hindi: "न", finger: "L-index", widthClass: "w-8 sm:w-10" },
    { id: "b", label: "B", hindi: "व", finger: "L-index", widthClass: "w-8 sm:w-10" },
    { id: "n", label: "N", hindi: "ल", finger: "R-index", widthClass: "w-8 sm:w-10" },
    { id: "m", label: "M", hindi: "स", finger: "R-index", widthClass: "w-8 sm:w-10" },
    { id: ",", label: ",", shiftLabel: "<", hindi: ",", finger: "R-middle", widthClass: "w-8 sm:w-10" },
    { id: ".", label: ".", shiftLabel: ">", hindi: ".", finger: "R-ring", widthClass: "w-8 sm:w-10" },
    { id: "/", label: "/", shiftLabel: "?", hindi: "य", finger: "R-pinky", widthClass: "w-8 sm:w-10" },
    { id: "RShift", label: "Shift", finger: "R-pinky", widthClass: "w-16 sm:w-[5.5rem]" },
  ],
  [{ id: " ", label: "SPACEBAR", finger: "R-thumb", widthClass: "w-56 sm:w-80" }],
];

const FINGER_NAMES: Record<FingerId, string> = {
  "L-pinky": "Left Pinky Finger",
  "L-ring": "Left Ring Finger",
  "L-middle": "Left Middle Finger",
  "L-index": "Left Index Finger",
  "L-thumb": "Left Thumb",
  "R-thumb": "Right Thumb",
  "R-index": "Right Index Finger",
  "R-middle": "Right Middle Finger",
  "R-ring": "Right Ring Finger",
  "R-pinky": "Right Pinky Finger",
};

const FINGER_COLORS: Record<FingerId, string> = {
  "L-pinky": "border-b-rose-400",
  "L-ring": "border-b-amber-400",
  "L-middle": "border-b-emerald-400",
  "L-index": "border-b-sky-400",
  "L-thumb": "border-b-indigo-400",
  "R-thumb": "border-b-indigo-400",
  "R-index": "border-b-violet-400",
  "R-middle": "border-b-emerald-400",
  "R-ring": "border-b-amber-400",
  "R-pinky": "border-b-rose-400",
};

const HINDI_CHAR_TO_KEY: Record<string, { keyId: string; shift?: boolean }> = {
  "ौ": { keyId: "q" }, "औ": { keyId: "q", shift: true },
  "ै": { keyId: "w" }, "ऐ": { keyId: "w", shift: true },
  "ा": { keyId: "e" }, "आ": { keyId: "e", shift: true },
  "ी": { keyId: "r" }, "ई": { keyId: "r", shift: true },
  "ू": { keyId: "t" }, "ऊ": { keyId: "t", shift: true },
  "ब": { keyId: "y" }, "भ": { keyId: "y", shift: true },
  "ह": { keyId: "u" }, "ङ": { keyId: "u", shift: true },
  "ग": { keyId: "i" }, "घ": { keyId: "i", shift: true },
  "द": { keyId: "o" }, "ध": { keyId: "o", shift: true },
  "ज": { keyId: "p" }, "झ": { keyId: "p", shift: true },
  "ड": { keyId: "[" }, "ढ": { keyId: "[", shift: true },
  "ो": { keyId: "a" }, "ओ": { keyId: "a", shift: true },
  "े": { keyId: "s" }, "ए": { keyId: "s", shift: true },
  "्": { keyId: "d" }, "अ": { keyId: "d", shift: true },
  "ि": { keyId: "f" }, "इ": { keyId: "f", shift: true },
  "ु": { keyId: "g" }, "उ": { keyId: "g", shift: true },
  "प": { keyId: "h" }, "फ": { keyId: "h", shift: true },
  "र": { keyId: "j" }, "ऋ": { keyId: "j", shift: true },
  "क": { keyId: "k" }, "ख": { keyId: "k", shift: true },
  "त": { keyId: "l" }, "थ": { keyId: "l", shift: true },
  "च": { keyId: ";" }, "छ": { keyId: ";", shift: true },
  "ट": { keyId: "'" }, "ठ": { keyId: "'", shift: true },
  "ं": { keyId: "x" }, "ँ": { keyId: "x", shift: true },
  "म": { keyId: "c" }, "ण": { keyId: "c", shift: true },
  "न": { keyId: "v" },
  "व": { keyId: "b" },
  "ल": { keyId: "n" },
  "स": { keyId: "m" }, "श": { keyId: "m", shift: true },
  "य": { keyId: "/" },
  "।": { keyId: "." },
};

function resolveTargetKey(targetChar: string): { keyId: string; shiftSide: "LShift" | "RShift" | null; finger: FingerId } {
  if (!targetChar) return { keyId: " ", shiftSide: null, finger: "R-thumb" };
  if (targetChar === "\n") return { keyId: "Enter", shiftSide: null, finger: "R-pinky" };
  if (targetChar === " ") return { keyId: " ", shiftSide: null, finger: "R-thumb" };

  if (HINDI_CHAR_TO_KEY[targetChar]) {
    const mapped = HINDI_CHAR_TO_KEY[targetChar];
    const def = KEY_ROWS.flat().find((k) => k.id === mapped.keyId);
    const finger = def?.finger || "R-index";
    const shiftSide = mapped.shift ? (finger.startsWith("L-") ? "RShift" : "LShift") : null;
    return { keyId: mapped.keyId, shiftSide, finger };
  }

  const lower = targetChar.toLowerCase();
  for (const row of KEY_ROWS) {
    for (const key of row) {
      if (key.id === lower || key.label.toLowerCase() === lower) {
        const needsShift = targetChar !== lower && /[A-Z]/.test(targetChar);
        const shiftSide = needsShift ? (key.finger.startsWith("L-") ? "RShift" : "LShift") : null;
        return { keyId: key.id, shiftSide, finger: key.finger };
      }
      if (key.shiftLabel === targetChar) {
        const shiftSide = key.finger.startsWith("L-") ? "RShift" : "LShift";
        return { keyId: key.id, shiftSide, finger: key.finger };
      }
    }
  }
  return { keyId: " ", shiftSide: null, finger: "R-thumb" };
}

function HandSvg({ side, activeFinger }: { side: "left" | "right"; activeFinger: FingerId | null }) {
  const prefix = side === "left" ? "L" : "R";
  const isActive = (part: string) => activeFinger === `${prefix}-${part}`;

  const fingers =
    side === "left"
      ? [
          { id: "pinky", x: 18, y: 34, h: 48 },
          { id: "ring", x: 40, y: 18, h: 60 },
          { id: "middle", x: 64, y: 10, h: 66 },
          { id: "index", x: 88, y: 20, h: 58 },
          { id: "thumb", x: 112, y: 58, h: 38, rotate: 24 },
        ]
      : [
          { id: "thumb", x: 12, y: 58, h: 38, rotate: -24 },
          { id: "index", x: 36, y: 20, h: 58 },
          { id: "middle", x: 60, y: 10, h: 66 },
          { id: "ring", x: 84, y: 18, h: 60 },
          { id: "pinky", x: 106, y: 34, h: 48 },
        ];

  return (
    <svg viewBox="0 0 142 135" className="h-24 w-28 sm:h-28 sm:w-32 select-none" aria-hidden="true">
      {/* Palm */}
      <rect
        x={side === "left" ? 18 : 28}
        y="68"
        width="94"
        height="54"
        rx="24"
        fill="#e2e8f0"
        fillOpacity="0.88"
        stroke="#64748b"
        strokeWidth="2"
      />
      {fingers.map((f) => {
        const active = isActive(f.id);
        return (
          <g
            key={f.id}
            transform={`${f.rotate ? `rotate(${f.rotate} ${f.x + 8} ${f.y + 18})` : ""} ${
              active ? "translate(0 -7)" : ""
            }`}
            className="transition-transform duration-150"
          >
            <rect
              x={f.x}
              y={f.y}
              width="17"
              height={f.h}
              rx="8.5"
              fill={active ? "#f59e0b" : "#f8fafc"}
              stroke={active ? "#b45309" : "#64748b"}
              strokeWidth={active ? "2.5" : "2"}
            />
            {active && (
              <circle cx={f.x + 8.5} cy={f.y + 8} r="4.5" fill="#1e3a8a">
                <animate attributeName="r" values="3.5;5.5;3.5" dur="0.8s" repeatCount="indefinite" />
              </circle>
            )}
          </g>
        );
      })}
    </svg>
  );
}

const KRUTIDEV_LEGENDS: Record<string, string> = {
  q: "ु", w: "ू", e: "म", r: "त", t: "ज", y: "ल", u: "न", i: "प", o: "व", p: "च", "[": "ख", "]": ",",
  a: "ं", s: "ए", d: "क", f: "ि", g: "ह", h: "ी", j: "र", k: "ा", l: "स", ";": "य", "'": "श",
  z: "्र", x: "ग", c: "ब", v: "अ", b: "इ", n: "द", m: "उ", ",": "ए", ".": "ण", "/": "ध",
};

interface AnimatedKeyboardHandsProps {
  targetChar: string;
  showHindiLegends?: boolean;
  keyboardMode?: "english" | "mangal" | "krutidev";
  compact?: boolean;
  variant?: "classic" | "overlay";
  wrongKey?: string | null;
}

const KEY_UNITS: Record<string, number> = {
  Backspace: 2,
  Tab: 1.5,
  "\\": 1.5,
  Caps: 1.75,
  Enter: 2.25,
  LShift: 2.25,
  RShift: 2.75,
  " ": 6.5,
};

function getKeyCoords(targetKeyId: string): { kx: number; ky: number } {
  const rowYs = [32, 82, 132, 182, 232];
  for (let r = 0; r < KEY_ROWS.length; r++) {
    const row = KEY_ROWS[r];
    if (r === 4) {
      if (targetKeyId === " ") return { kx: 500, ky: rowYs[4] };
      continue;
    }
    let acc = 0;
    const totalUnits = row.reduce((sum, k) => sum + (KEY_UNITS[k.id] || 1), 0);
    for (const k of row) {
      const u = KEY_UNITS[k.id] || 1;
      if (k.id === targetKeyId) {
        const kx = ((acc + u / 2) / totalUnits) * 940 + 30;
        return { kx, ky: rowYs[r] };
      }
      acc += u;
    }
  }
  return { kx: 500, ky: 232 };
}

const FINGER_REST_COORDS: Record<FingerId, { fx: number; fy: number }> = {
  "L-pinky": { fx: 150, fy: 230 },
  "L-ring": { fx: 215, fy: 205 },
  "L-middle": { fx: 280, fy: 195 },
  "L-index": { fx: 345, fy: 208 },
  "L-thumb": { fx: 425, fy: 275 },
  "R-thumb": { fx: 575, fy: 275 },
  "R-index": { fx: 635, fy: 208 },
  "R-middle": { fx: 700, fy: 195 },
  "R-ring": { fx: 765, fy: 205 },
  "R-pinky": { fx: 830, fy: 230 },
};

function AnatomicalHand({
  side,
  activeFinger,
  shiftFinger,
  fingerOffset,
  shiftOffset,
}: {
  side: "left" | "right";
  activeFinger: FingerId;
  shiftFinger: FingerId | null;
  fingerOffset: { dx: number; dy: number };
  shiftOffset: { dx: number; dy: number };
}) {
  const isLeft = side === "left";
  const prefix = isLeft ? "L" : "R";
  const activeOnThisHand = activeFinger.startsWith(`${prefix}-`);
  const shiftOnThisHand = shiftFinger !== null && shiftFinger.startsWith(`${prefix}-`);

  const handShiftX = activeOnThisHand
    ? fingerOffset.dx * 0.22
    : shiftOnThisHand
    ? shiftOffset.dx * 0.22
    : 0;
  const handShiftY = activeOnThisHand
    ? fingerOffset.dy * 0.22
    : shiftOnThisHand
    ? shiftOffset.dy * 0.22
    : 0;

  const isHighlighted = (part: string) => {
    const id = `${prefix}-${part}` as FingerId;
    return id === activeFinger || id === shiftFinger;
  };

  // Left hand anatomical paths in 0..420 x 0..330 local space (mirrored cleanly for right hand)
  const fingers = [
    {
      part: "pinky",
      path: "M 54 162 C 44 128, 36 92, 42 74 C 46 62, 62 62, 68 74 C 75 90, 82 124, 88 152 Z",
      nail: "M 45 77 C 47 68, 60 68, 64 76 C 60 82, 49 82, 45 77 Z",
      knuckle: "M 52 108 Q 62 105 70 108",
    },
    {
      part: "ring",
      path: "M 92 146 C 86 102, 82 58, 90 36 C 95 22, 114 22, 120 36 C 127 56, 128 100, 130 142 Z",
      nail: "M 93 38 C 96 27, 112 27, 116 38 C 110 44, 98 44, 93 38 Z",
      knuckle: "M 97 82 Q 108 79 118 82",
    },
    {
      part: "middle",
      path: "M 136 140 C 134 90, 134 40, 144 18 C 150 4, 170 4, 176 18 C 183 40, 182 90, 180 140 Z",
      nail: "M 147 20 C 151 9, 168 9, 172 20 C 166 26, 152 26, 147 20 Z",
      knuckle: "M 148 72 Q 160 69 172 72",
    },
    {
      part: "index",
      path: "M 186 146 C 188 102, 194 56, 206 36 C 213 24, 232 26, 236 40 C 240 62, 232 108, 224 152 Z",
      nail: "M 208 38 C 213 28, 229 29, 232 40 C 226 46, 212 45, 208 38 Z",
      knuckle: "M 202 84 Q 214 82 225 86",
    },
    {
      part: "thumb",
      path: "M 238 192 C 254 166, 276 138, 294 128 C 306 121, 318 130, 314 144 C 308 168, 286 206, 260 232 Z",
      nail: "M 294 132 C 302 127, 312 133, 309 143 C 303 145, 295 140, 294 132 Z",
      knuckle: "M 270 166 Q 280 168 286 176",
    },
  ];

  const baseTransform = isLeft
    ? `translate(${55 + handShiftX}, ${58 + handShiftY}) scale(0.95)`
    : `translate(${945 + handShiftX}, ${58 + handShiftY}) scale(-0.95, 0.95)`;

  return (
    <g transform={baseTransform} className="transition-transform duration-150 ease-out">
      {/* Anatomical Palm & Wrist */}
      <path
        d="M 52 156 C 50 205, 52 255, 68 298 L 238 298 C 248 265, 258 240, 262 226 C 250 198, 238 166, 224 148 C 178 136, 108 136, 52 156 Z"
        fill="url(#handSkinGrad)"
        stroke="rgba(120, 95, 88, 0.35)"
        strokeWidth="1.5"
      />

      {/* Fingers */}
      {fingers.map((f) => {
        const id = `${prefix}-${f.part}` as FingerId;
        const active = isHighlighted(f.part);
        const rawOffset = id === activeFinger ? fingerOffset : id === shiftFinger ? shiftOffset : { dx: 0, dy: 0 };
        const localDx = (isLeft ? rawOffset.dx : -rawOffset.dx) * 0.72;
        const localDy = rawOffset.dy * 0.72;

        return (
          <g
            key={f.part}
            className="transition-transform duration-150 ease-out"
            transform={active ? `translate(${localDx} ${localDy})` : ""}
          >
            <path
              d={f.path}
              fill={active ? "url(#activeFingerGrad)" : "url(#handSkinGrad)"}
              stroke={active ? "rgba(14, 165, 233, 0.95)" : "rgba(120, 95, 88, 0.38)"}
              strokeWidth={active ? "2.2" : "1.4"}
            />
            <path
              d={f.nail}
              fill={active ? "rgba(224, 242, 254, 0.8)" : "rgba(255, 245, 240, 0.45)"}
            />
            <path
              d={f.knuckle}
              fill="none"
              stroke={active ? "rgba(14, 116, 144, 0.6)" : "rgba(120, 95, 88, 0.32)"}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>
        );
      })}
    </g>
  );
}

function OverlayHandsSvg({
  activeFinger,
  targetKeyId,
  shiftSide,
}: {
  activeFinger: FingerId;
  targetKeyId: string;
  shiftSide: "LShift" | "RShift" | null;
}) {
  const { kx, ky } = getKeyCoords(targetKeyId);
  const { fx, fy } = FINGER_REST_COORDS[activeFinger];
  const fingerOffset = {
    dx: Math.max(-95, Math.min(95, kx - fx)),
    dy: Math.max(-135, Math.min(55, ky - fy)),
  };

  const shiftCoords = shiftSide ? getKeyCoords(shiftSide) : null;
  const shiftFinger: FingerId | null = shiftSide === "LShift" ? "L-pinky" : shiftSide === "RShift" ? "R-pinky" : null;
  const shiftRest = shiftFinger ? FINGER_REST_COORDS[shiftFinger] : null;
  const shiftOffset =
    shiftCoords && shiftRest
      ? {
          dx: Math.max(-95, Math.min(95, shiftCoords.kx - shiftRest.fx)),
          dy: Math.max(-135, Math.min(55, shiftCoords.ky - shiftRest.fy)),
        }
      : { dx: 0, dy: 0 };

  return (
    <svg
      viewBox="0 0 1000 355"
      className="pointer-events-none absolute inset-x-0 top-0 h-full w-full select-none z-20 overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="handSkinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(186, 146, 134, 0.62)" />
          <stop offset="72%" stopColor="rgba(186, 146, 134, 0.36)" />
          <stop offset="100%" stopColor="rgba(186, 146, 134, 0.02)" />
        </linearGradient>
        <linearGradient id="activeFingerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(34, 211, 238, 0.88)" />
          <stop offset="70%" stopColor="rgba(56, 189, 248, 0.58)" />
          <stop offset="100%" stopColor="rgba(186, 146, 134, 0.25)" />
        </linearGradient>
      </defs>

      <AnatomicalHand
        side="left"
        activeFinger={activeFinger}
        shiftFinger={shiftFinger}
        fingerOffset={fingerOffset}
        shiftOffset={shiftOffset}
      />
      <AnatomicalHand
        side="right"
        activeFinger={activeFinger}
        shiftFinger={shiftFinger}
        fingerOffset={fingerOffset}
        shiftOffset={shiftOffset}
      />
    </svg>
  );
}

export default function AnimatedKeyboardHands({
  targetChar,
  showHindiLegends = false,
  keyboardMode,
  compact = false,
  variant = "classic",
  wrongKey = null,
}: AnimatedKeyboardHandsProps) {
  const effectiveMode = keyboardMode ?? (showHindiLegends ? "mangal" : "english");
  const { keyId, shiftSide, finger } = useMemo(() => resolveTargetKey(targetChar), [targetChar]);
  const displayChar = targetChar === " " ? "SPACE" : targetChar === "\n" ? "ENTER" : targetChar || "—";
  const normalizedWrong = wrongKey ? wrongKey.toLowerCase() : null;
  const modeLabel =
    effectiveMode === "mangal"
      ? "Hindi (Mangal Inscript)"
      : effectiveMode === "krutidev"
      ? "Hindi (KrutiDev 010)"
      : "English (QWERTY)";

  if (variant === "overlay") {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-sm">
        {/* Finger Guide Header */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-2 border border-slate-200">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700 sm:text-sm">
            <span className="inline-flex h-7 min-w-[2.25rem] items-center justify-center rounded-lg bg-blue-600 px-2 font-mono text-xs font-black text-white shadow-sm">
              {displayChar}
            </span>
            <span>
              {shiftSide ? "Hold Shift + Press" : "Press"} with{" "}
              <strong className="text-blue-700">{FINGER_NAMES[finger]}</strong>
            </span>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-bold">
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-slate-200/80 px-2.5 py-0.5 text-slate-700">
              {modeLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-blue-700">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-600"></span> Next Key
            </span>
            <span className="inline-flex items-center gap-1.5 text-red-600">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500"></span> Wrong Key
            </span>
          </div>
        </div>

        {/* Dark Keyboard + Translucent Overlaid Hands */}
        <div className="overflow-x-auto pb-10 sm:pb-14">
          <div className="relative mx-auto w-fit min-w-[600px] sm:min-w-[680px] rounded-2xl border border-slate-300 bg-[#f1f3f5] p-2.5 sm:p-3.5 shadow-inner">
            <div className="flex flex-col items-center gap-1.5">
              {KEY_ROWS.map((row, rowIdx) => (
                <div key={rowIdx} className="flex w-full items-center justify-center gap-1 sm:gap-1.5">
                  {row.map((key) => {
                    const isTarget = key.id === keyId;
                    const isShiftTarget = shiftSide !== null && key.id === shiftSide;
                    const isWrong = normalizedWrong !== null && key.id === normalizedWrong && !isTarget;
                    const active = isTarget || isShiftTarget;
                    const isHomeGuide = key.id === "f" || key.id === "j";

                    return (
                      <div
                        key={key.id}
                        className={`relative flex h-9 sm:h-10 ${
                          key.widthClass || "w-9 sm:w-10"
                        } select-none flex-col items-center justify-center rounded-md border text-[10px] font-bold transition-all duration-100 sm:text-xs ${
                          isWrong
                            ? "z-10 scale-105 border-red-400 bg-red-600 text-white shadow-[0_0_14px_rgba(239,68,68,0.85)] ring-2 ring-red-300"
                            : active
                              ? "z-10 -translate-y-0.5 scale-105 border-cyan-300 bg-blue-600 text-white shadow-[0_0_16px_rgba(37,99,235,0.85)] ring-2 ring-cyan-300"
                              : "border-neutral-700 bg-[#0d0d0f] text-white/95 shadow-sm"
                        }`}
                      >
                        {key.shiftLabel && (
                          <span className={`text-[8px] leading-none ${active || isWrong ? "text-white/90" : "text-neutral-400"}`}>
                            {key.shiftLabel}
                          </span>
                        )}
                        <span className="leading-none">{key.label}</span>
                        {effectiveMode === "mangal" && key.hindi && (
                          <span className="mt-0.5 text-[8px] leading-none text-amber-300">{key.hindi}</span>
                        )}
                        {effectiveMode === "krutidev" && KRUTIDEV_LEGENDS[key.id] && (
                          <span className="mt-0.5 text-[8px] leading-none text-emerald-300">{KRUTIDEV_LEGENDS[key.id]}</span>
                        )}
                        {isHomeGuide && (
                          <span className={`mt-0.5 h-0.5 w-3 rounded-full ${active ? "bg-cyan-200" : "bg-neutral-500"}`}></span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            <OverlayHandsSvg activeFinger={finger} targetKeyId={keyId} shiftSide={shiftSide} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-slate-100/90 p-3 sm:p-4 shadow-inner">
      {/* Finger Guide Header */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white px-3.5 py-2 shadow-sm ring-1 ring-slate-200">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700 sm:text-sm">
          <span className="inline-flex h-7 min-w-[2rem] items-center justify-center rounded-lg bg-blue-900 px-2 font-mono text-xs font-black text-amber-300">
            {displayChar}
          </span>
          <span>
            {shiftSide ? "Hold Shift + Press" : "Press"} with{" "}
            <strong className="text-blue-800">{FINGER_NAMES[finger]}</strong>
          </span>
        </div>
        <span className="hidden rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-black text-amber-900 sm:inline-flex items-center gap-1">
          <i className="fa-solid fa-hand"></i> Sarkari Selection Animated Finger Guide
        </span>
      </div>

      {/* Keyboard */}
      <div className="overflow-x-auto pb-1">
        <div className="mx-auto flex w-fit flex-col items-center gap-1.5">
          {KEY_ROWS.map((row, rowIdx) => (
            <div key={rowIdx} className="flex items-center justify-center gap-1 sm:gap-1.5">
              {row.map((key) => {
                const isTarget = key.id === keyId;
                const isShiftTarget = shiftSide !== null && key.id === shiftSide;
                const active = isTarget || isShiftTarget;
                const isHomeGuide = key.id === "f" || key.id === "j";

                return (
                  <div
                    key={key.id}
                    className={`relative flex ${compact ? "h-8 sm:h-9" : "h-9 sm:h-11"} ${
                      key.widthClass || "w-8 sm:w-10"
                    } select-none flex-col items-center justify-center rounded-lg border border-b-[3px] text-[11px] font-extrabold transition-all duration-150 sm:text-xs ${
                      active
                        ? "z-10 -translate-y-0.5 scale-105 border-amber-400 border-b-amber-500 bg-blue-700 text-white shadow-lg ring-2 ring-amber-300"
                        : `border-slate-300 ${FINGER_COLORS[key.finger]} bg-white text-slate-800 shadow-sm`
                    }`}
                  >
                    {key.shiftLabel && (
                      <span className={`text-[9px] leading-none ${active ? "text-amber-200" : "text-slate-400"}`}>
                        {key.shiftLabel}
                      </span>
                    )}
                    <span className="leading-none">{key.label}</span>
                    {showHindiLegends && key.hindi && (
                      <span className={`mt-0.5 text-[9px] leading-none ${active ? "text-amber-300" : "text-emerald-700"}`}>
                        {key.hindi}
                      </span>
                    )}
                    {isHomeGuide && (
                      <span
                        className={`mt-0.5 h-0.5 w-3 rounded-full ${active ? "bg-amber-300" : "bg-blue-500/60"}`}
                      ></span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Animated Hands */}
      <div className="mt-2 hidden items-center justify-center gap-10 sm:flex md:gap-20">
        <div className="flex flex-col items-center">
          <HandSvg side="left" activeFinger={finger.startsWith("L-") ? finger : shiftSide === "LShift" ? "L-pinky" : null} />
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Left Hand</span>
        </div>
        <div className="flex flex-col items-center">
          <HandSvg side="right" activeFinger={finger.startsWith("R-") ? finger : shiftSide === "RShift" ? "R-pinky" : null} />
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Right Hand</span>
        </div>
      </div>
    </div>
  );
}
