"use client";

import React, { useLayoutEffect, useMemo, useRef } from "react";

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
  [
    { id: "LCtrl", label: "ctrl", finger: "L-pinky", widthClass: "w-11 sm:w-14" },
    { id: "LAlt", label: "alt", finger: "L-thumb", widthClass: "w-10 sm:w-12" },
    { id: "LCmd", label: "cmd", finger: "L-thumb", widthClass: "w-12 sm:w-14" },
    { id: " ", label: "SPACEBAR", finger: "R-thumb", widthClass: "w-48 sm:w-64" },
    { id: "RCmd", label: "cmd", finger: "R-thumb", widthClass: "w-12 sm:w-14" },
    { id: "RAlt", label: "alt", finger: "R-thumb", widthClass: "w-10 sm:w-12" },
    { id: "RCtrl", label: "ctrl", finger: "R-pinky", widthClass: "w-11 sm:w-14" },
  ],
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

const KRUTIDEV_CHAR_TO_KEY: Record<string, { keyId: string; shift?: boolean }> = {
  "ं": { keyId: "x" }, "ँ": { keyId: "x", shift: true },
  "।": { keyId: "a", shift: true },
  "े": { keyId: "s" }, "ै": { keyId: "s", shift: true },
  "क": { keyId: "d" }, "क्": { keyId: "d", shift: true },
  "ि": { keyId: "f" }, "इ": { keyId: "f", shift: true },
  "ह": { keyId: "g" }, "ळ": { keyId: "g", shift: true },
  "ी": { keyId: "h" }, "भ्": { keyId: "h", shift: true },
  "र": { keyId: "j" }, "श्र": { keyId: "j", shift: true },
  "ा": { keyId: "k" }, "ज्ञ": { keyId: "k", shift: true },
  "स": { keyId: "l" }, "स्": { keyId: "l", shift: true },
  "य": { keyId: ";" }, "रू": { keyId: ";", shift: true },
  "ष्": { keyId: "'" }, "श्": { keyId: "'", shift: true },
  "ु": { keyId: "q" }, "फ": { keyId: "q", shift: true },
  "ू": { keyId: "w" }, "ॅ": { keyId: "w", shift: true },
  "म": { keyId: "e" }, "म्": { keyId: "e", shift: true },
  "त": { keyId: "r" }, "त्": { keyId: "r", shift: true },
  "ज": { keyId: "t" }, "ज्": { keyId: "t", shift: true },
  "ल": { keyId: "y" }, "ल्": { keyId: "y", shift: true },
  "न": { keyId: "u" }, "न्": { keyId: "u", shift: true },
  "प": { keyId: "i" }, "प्": { keyId: "i", shift: true },
  "व": { keyId: "o" }, "व्": { keyId: "o", shift: true },
  "च": { keyId: "p" }, "च्": { keyId: "p", shift: true },
  "क्ष्": { keyId: "[" }, "़": { keyId: "]" },
  "द्व": { keyId: "]", shift: true },
  "ग": { keyId: "x" }, "ग्": { keyId: "x", shift: true },
  "ब": { keyId: "c" }, "ब्": { keyId: "c", shift: true },
  "अ": { keyId: "v" }, "ट": { keyId: "v", shift: true },
  "ठ": { keyId: "b", shift: true },
  "द": { keyId: "n" }, "छ": { keyId: "n", shift: true },
  "ड": { keyId: "m" }, "उ": { keyId: "m", shift: true },
  "ष": { keyId: ",", shift: true }, "झ": { keyId: ".", shift: true },
  "ध्": { keyId: "/" }, "घ्": { keyId: "/", shift: true },
  "१": { keyId: "1" }, "२": { keyId: "2" }, "३": { keyId: "3" },
  "४": { keyId: "4" }, "५": { keyId: "5" }, "६": { keyId: "6" },
  "७": { keyId: "7" }, "८": { keyId: "8" }, "९": { keyId: "9" },
  "०": { keyId: "0" }, "ृ": { keyId: "=" }, "ऋ": { keyId: "=", shift: true },
};

function resolveTargetKey(
  targetChar: string,
  mode: "english" | "mangal" | "krutidev" = "english"
): { keyId: string; shiftSide: "LShift" | "RShift" | null; finger: FingerId } {
  if (!targetChar) return { keyId: " ", shiftSide: null, finger: "R-thumb" };
  if (targetChar === "\n" || targetChar === "⏎") return { keyId: "Enter", shiftSide: null, finger: "R-pinky" };
  if (targetChar === " ") return { keyId: " ", shiftSide: null, finger: "R-thumb" };

  if (mode === "krutidev" && KRUTIDEV_CHAR_TO_KEY[targetChar]) {
    const mapped = KRUTIDEV_CHAR_TO_KEY[targetChar];
    const def = KEY_ROWS.flat().find((k) => k.id === mapped.keyId);
    const finger = def?.finger || "R-index";
    const shiftSide = mapped.shift ? (finger.startsWith("L-") ? "RShift" : "LShift") : null;
    return { keyId: mapped.keyId, shiftSide, finger };
  }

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
            transform={`${f.rotate ? `rotate(${f.rotate} ${f.x + 8} ${f.y + 18})` : ""} ${active ? "translate(0 -7)" : ""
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

// Highlighted fingertip coordinates in the original hand image canvases.
const HAND_TIPS: Record<string, [number, number]> = {
  "left-bottom-row-1": [507,227], "left-bottom-row-2": [463,219], "left-bottom-row-3": [367,221], "left-bottom-row-4": [309,229], "left-bottom-row-5": [289,233], "left-bottom-row-7": [214,231],
  "left-home-row-1": [486,185], "left-home-row-2": [443,191], "left-home-row-3": [388,179], "left-home-row-4": [341,175], "left-home-row-5": [288,195],
  "left-num-row-2": [471,75], "left-num-row-3": [419,73], "left-num-row-4": [369,67], "left-num-row-5": [306,77], "left-num-row-6": [257,77],
  "left-top-row-1": [462,127], "left-top-row-2": [435,131], "left-top-row-3": [378,123], "left-top-row-4": [327,119], "left-top-row-5": [272,127],
  "right-bottom-row-1": [163,209], "right-bottom-row-2": [200,207], "right-bottom-row-3": [279,209], "right-bottom-row-4": [334,217], "right-bottom-row-5": [379,211], "right-bottom-row-6": [426,221],
  "right-home-row-1": [155,175], "right-home-row-2": [197,181], "right-home-row-3": [253,169], "right-home-row-4": [299,165], "right-home-row-5": [352,183], "right-home-row-6": [409,175], "right-home-row-8": [491,171],
  "right-num-row-0": [104,65], "right-num-row-1": [161,65], "right-num-row-2": [210,59], "right-num-row-3": [265,65], "right-num-row-4": [324,57], "right-num-row-5": [376,63], "right-num-row-6": [427,63],
  "right-top-row-1": [135,117], "right-top-row-2": [179,119], "right-top-row-3": [238,121], "right-top-row-4": [287,115], "right-top-row-5": [336,113], "right-top-row-6": [376,119], "right-top-row-7": [424,125], "right-top-row-8": [473,127], "space": [178,279],
};

const LEFT_KEY_HAND_MAP: Record<string, string> = {
  // Number row
  "`": "/hands/left-num-row-6.png",
  "1": "/hands/left-num-row-6.png",
  "2": "/hands/left-num-row-5.png",
  "3": "/hands/left-num-row-4.png",
  "4": "/hands/left-num-row-3.png",
  "5": "/hands/left-num-row-2.png",
  // Top row
  Tab: "/hands/left-top-row-5.png",
  q: "/hands/left-top-row-5.png",
  w: "/hands/left-top-row-4.png",
  e: "/hands/left-top-row-3.png",
  r: "/hands/left-top-row-2.png",
  t: "/hands/left-top-row-1.png",
  // Home row
  Caps: "/hands/left-home-row-5.png",
  a: "/hands/left-home-row-5.png",
  s: "/hands/left-home-row-4.png",
  d: "/hands/left-home-row-3.png",
  f: "/hands/left-home-row-2.png",
  g: "/hands/left-home-row-1.png",
  // Bottom row
  LShift: "/hands/left-bottom-row-7.png",
  z: "/hands/left-bottom-row-5.png",
  x: "/hands/left-bottom-row-4.png",
  c: "/hands/left-bottom-row-3.png",
  v: "/hands/left-bottom-row-2.png",
  b: "/hands/left-bottom-row-1.png",
};

const RIGHT_KEY_HAND_MAP: Record<string, string> = {
  // Number row
  "6": "/hands/right-num-row-0.png",
  "7": "/hands/right-num-row-1.png",
  "8": "/hands/right-num-row-2.png",
  "9": "/hands/right-num-row-3.png",
  "0": "/hands/right-num-row-4.png",
  "-": "/hands/right-num-row-5.png",
  "=": "/hands/right-num-row-6.png",
  Backspace: "/hands/right-num-row-6.png",
  // Top row
  y: "/hands/right-top-row-1.png",
  u: "/hands/right-top-row-2.png",
  i: "/hands/right-top-row-3.png",
  o: "/hands/right-top-row-4.png",
  p: "/hands/right-top-row-5.png",
  "[": "/hands/right-top-row-6.png",
  "]": "/hands/right-top-row-7.png",
  "\\": "/hands/right-top-row-8.png",
  // Home row
  h: "/hands/right-home-row-1.png",
  j: "/hands/right-home-row-2.png",
  k: "/hands/right-home-row-3.png",
  l: "/hands/right-home-row-4.png",
  ";": "/hands/right-home-row-5.png",
  "'": "/hands/right-home-row-6.png",
  Enter: "/hands/right-home-row-8.png",
  // Bottom row
  n: "/hands/right-bottom-row-1.png",
  m: "/hands/right-bottom-row-2.png",
  ",": "/hands/right-bottom-row-3.png",
  ".": "/hands/right-bottom-row-4.png",
  "/": "/hands/right-bottom-row-5.png",
  RShift: "/hands/right-bottom-row-6.png",
  // Space
  " ": "/hands/space.png",
};

function resolveHandImages(targetKeyId: string, shiftSide: "LShift" | "RShift" | null): {
  leftSrc: string;
  rightSrc: string;
} {
  let leftSrc = LEFT_KEY_HAND_MAP[targetKeyId] || "/hands/left-resting-hand.png";
  let rightSrc = RIGHT_KEY_HAND_MAP[targetKeyId] || "/hands/right-resting-hand.png";

  if (shiftSide === "LShift") {
    leftSrc = "/hands/left-bottom-row-7.png";
  } else if (shiftSide === "RShift") {
    rightSrc = "/hands/right-bottom-row-6.png";
  }

  return { leftSrc, rightSrc };
}

export default function AnimatedKeyboardHands({
  targetChar,
  showHindiLegends = false,
  keyboardMode,
  compact = false,
  variant = "classic",
  wrongKey = null,
}: AnimatedKeyboardHandsProps) {
  const keyboardRef = useRef<HTMLDivElement>(null);
  const leftHandRef = useRef<HTMLImageElement>(null);
  const rightHandRef = useRef<HTMLImageElement>(null);
  const effectiveMode = keyboardMode ?? (showHindiLegends ? "mangal" : "english");
  const { keyId, shiftSide, finger } = useMemo(() => resolveTargetKey(targetChar, effectiveMode), [targetChar, effectiveMode]);
  const displayChar = targetChar === " " ? "SPACE" : targetChar === "\n" ? "ENTER" : targetChar || "—";
  const normalizedWrong = wrongKey ? wrongKey.toLowerCase() : null;
  const modeLabel =
    effectiveMode === "mangal"
      ? "Hindi (Mangal Inscript)"
      : effectiveMode === "krutidev"
        ? "Hindi (KrutiDev 010)"
        : "English (QWERTY)";

  const { leftSrc, rightSrc } = useMemo(() => resolveHandImages(keyId, shiftSide), [keyId, shiftSide]);

  useLayoutEffect(() => {
    if (variant !== "overlay") return;
    const keyboard = keyboardRef.current;
    if (!keyboard) return;
    const align = (img: HTMLImageElement | null, src: string, target: string) => {
      if (!img) return;
      img.style.transform = "";
      const tip = HAND_TIPS[src.split("/").pop()?.replace(".png", "") || ""];
      const key = Array.from(keyboard.querySelectorAll<HTMLElement>("[data-key-id]")).find((element) => element.dataset.keyId === target);
      if (!tip || !key) return;
      const imageRect = img.getBoundingClientRect();
      const keyRect = key.getBoundingClientRect();
      const canvasWidth = src.includes("/left-") ? 594 : 672;
      const x = keyRect.left + keyRect.width / 2 - (imageRect.left + tip[0] * imageRect.width / canvasWidth);
      const y = keyRect.top + keyRect.height / 2 - (imageRect.top + tip[1] * imageRect.height / 652);
      img.style.transform = `translate(${x}px, ${y}px)`;
    };
    const update = () => {
      align(leftHandRef.current, leftSrc, shiftSide === "LShift" ? "LShift" : keyId);
      align(rightHandRef.current, rightSrc, shiftSide === "RShift" ? "RShift" : keyId);
    };
    update();
    const leftHand = leftHandRef.current;
    const rightHand = rightHandRef.current;
    leftHand?.addEventListener("load", update);
    rightHand?.addEventListener("load", update);
    const observer = new ResizeObserver(update);
    observer.observe(keyboard);
    return () => {
      observer.disconnect();
      leftHand?.removeEventListener("load", update);
      rightHand?.removeEventListener("load", update);
    };
  }, [keyId, shiftSide, leftSrc, rightSrc, variant]);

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
        <div className="overflow-x-auto overflow-y-hidden pb-52 sm:pb-60">
          <div ref={keyboardRef} className="relative mx-auto w-fit min-w-[600px] sm:min-w-[680px] rounded-2xl border border-slate-300 bg-[#f1f3f5] p-2.5 sm:p-3.5 shadow-inner">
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
                        data-key-id={key.id}
                        className={`relative flex h-9 sm:h-10 ${key.widthClass || "w-9 sm:w-10"
                          } select-none flex-col items-center justify-center rounded-md border text-[10px] font-bold transition-all duration-100 sm:text-xs ${isWrong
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

            {/* Real Hand PNG Overlays from /public/hands/ */}
            <img
              ref={leftHandRef}
              src={leftSrc}
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute -left-[13%] -bottom-[173px] sm:-bottom-[201px] w-[60%] max-w-[430px] opacity-90 z-20"
            />
            <img
              ref={rightHandRef}
              src={rightSrc}
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute -right-[1%] -bottom-[155px] sm:-bottom-[183px] w-[60%] max-w-[430px] opacity-90 z-20"
            />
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
                    className={`relative flex ${compact ? "h-8 sm:h-9" : "h-9 sm:h-11"} ${key.widthClass || "w-8 sm:w-10"
                      } select-none flex-col items-center justify-center rounded-lg border border-b-[3px] text-[11px] font-extrabold transition-all duration-150 sm:text-xs ${active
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
