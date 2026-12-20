"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useAppShell } from "@/components/AppShell";
import {
  FONT_MODE_OPTIONS,
  FontConversionMode,
  convertHindiFont,
} from "@/lib/hindiFontConverter";
import { ToolType } from "@/lib/typingData";

const SAMPLE_TEXTS: Record<FontConversionMode, string> = {
  "krutidev-to-unicode": "ijh{kk esa d{k rFkk Ldwy ds Nk=ksa dk p;u gksrk gSA",
  "unicode-to-krutidev": "परीक्षा में दक्ष तथा स्कूल के छात्रों का चयन होता है।",
  "chanakya-to-unicode": "परीक्षा में सफलता के लिए नियमित अभ्यास आवश्यक है।",
  "unicode-to-chanakya": "परीक्षा में सफलता के लिए नियमित अभ्यास आवश्यक है।",
  "shusha-to-unicode": "pariksha me safalta ke liye niyamit abhyas zaroori hai|",
  "unicode-to-shusha": "परीक्षा में सफलता के लिए नियमित अभ्यास आवश्यक है।",
};

function ToolsContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const toolParam = searchParams.get("tool") as ToolType | null;
  const { triggerToast } = useAppShell();

  const [selectedTool, setSelectedTool] = useState<ToolType>("converter");
  const [fontMode, setFontMode] = useState<FontConversionMode>("krutidev-to-unicode");
  const [autoConvert, setAutoConvert] = useState<boolean>(true);
  const [inputFontText, setInputFontText] = useState<string>("");
  const [outputFontText, setOutputFontText] = useState<string>("");

  const [virtualKeyInput, setVirtualKeyInput] = useState<string>("");
  const [sourceTransText, setSourceTransText] = useState<string>("");
  const [outputTransText, setOutputTransText] = useState<string>("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (pathname.includes("mangal-to-krutidev")) {
      setSelectedTool("converter");
      setFontMode("unicode-to-krutidev");
    } else if (pathname.includes("krutidev-to-mangal")) {
      setSelectedTool("converter");
      setFontMode("krutidev-to-unicode");
    } else if (toolParam && ["converter", "keyboard", "translator"].includes(toolParam)) {
      setSelectedTool(toolParam);
    }
  }, [toolParam, pathname]);

  useEffect(() => {
    if (autoConvert) {
      setOutputFontText(convertHindiFont(inputFontText, fontMode));
    }
  }, [inputFontText, fontMode, autoConvert]);

  const activeModeMeta = useMemo(
    () => FONT_MODE_OPTIONS.find((m) => m.id === fontMode) || FONT_MODE_OPTIONS[0],
    [fontMode]
  );

  const handleManualConvert = () => {
    setOutputFontText(convertHindiFont(inputFontText, fontMode));
  };

  const handleSwapDirection = () => {
    const swapMap: Record<FontConversionMode, FontConversionMode> = {
      "krutidev-to-unicode": "unicode-to-krutidev",
      "unicode-to-krutidev": "krutidev-to-unicode",
      "chanakya-to-unicode": "unicode-to-chanakya",
      "unicode-to-chanakya": "chanakya-to-unicode",
      "shusha-to-unicode": "unicode-to-shusha",
      "unicode-to-shusha": "shusha-to-unicode",
    };
    const nextMode = swapMap[fontMode];
    const prevOutput = outputFontText;
    setFontMode(nextMode);
    if (prevOutput) {
      setInputFontText(prevOutput);
    }
  };

  const copyConvertedText = () => {
    if (!outputFontText) return;
    navigator.clipboard.writeText(outputFontText);
    triggerToast("Converted text copied to clipboard!");
  };

  const downloadResultTxt = () => {
    if (!outputFontText) return;
    const blob = new Blob([outputFontText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fontMode}-converted.txt`;
    a.click();
    URL.revokeObjectURL(url);
    triggerToast("Downloaded converted .txt file!");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === "string" ? reader.result : "";
      setInputFontText(text);
      if (!autoConvert) {
        setOutputFontText(convertHindiFont(text, fontMode));
      }
      triggerToast(`Loaded ${file.name}`);
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const performTranslation = () => {
    setOutputTransText(sourceTransText ? "हिंदी अनुवाद: " + sourceTransText : "Please enter text to translate.");
  };

  const inputWords = inputFontText.trim() ? inputFontText.trim().split(/\s+/).length : 0;
  const outputWords = outputFontText.trim() ? outputFontText.trim().split(/\s+/).length : 0;

  return (
    <section className="space-y-6">
      <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedTool("converter")}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
                selectedTool === "converter" ? "bg-blue-700 text-white shadow" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <i className="fa-solid fa-font mr-1.5"></i> Hindi Font Converter
            </button>
            <button
              onClick={() => setSelectedTool("keyboard")}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
                selectedTool === "keyboard" ? "bg-blue-700 text-white shadow" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <i className="fa-solid fa-keyboard mr-1.5"></i> Virtual Keyboard
            </button>
            <button
              onClick={() => setSelectedTool("translator")}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
                selectedTool === "translator" ? "bg-blue-700 text-white shadow" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <i className="fa-solid fa-language mr-1.5"></i> Language Translator
            </button>
          </div>
        </div>

        {selectedTool === "converter" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-slate-900">
                  All-in-One Hindi Font Converter
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{activeModeMeta.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <label className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoConvert}
                    onChange={(e) => setAutoConvert(e.target.checked)}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span>Live Auto-Convert</span>
                </label>
              </div>
            </div>

            {/* Conversion Mode Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {FONT_MODE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFontMode(opt.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition ${
                    fontMode === opt.id
                      ? "bg-blue-700 text-white shadow-sm ring-2 ring-blue-200"
                      : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Action Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 border border-slate-200 p-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setInputFontText(SAMPLE_TEXTS[fontMode] || SAMPLE_TEXTS["krutidev-to-unicode"])}
                  className="rounded-lg bg-white border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
                >
                  <i className="fa-solid fa-wand-magic-sparkles mr-1 text-amber-600"></i> Load Sample
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="rounded-lg bg-white border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
                >
                  <i className="fa-solid fa-upload mr-1 text-blue-600"></i> Upload .txt
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,text/plain"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={handleSwapDirection}
                  className="rounded-lg bg-white border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition"
                >
                  <i className="fa-solid fa-right-left mr-1"></i> Swap
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setInputFontText("");
                  setOutputFontText("");
                }}
                className="rounded-lg bg-white border border-red-200 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50 transition"
              >
                <i className="fa-solid fa-trash-can mr-1"></i> Clear
              </button>
            </div>

            {/* Dual Input / Output Textareas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>Input: {activeModeMeta.fromLabel}</span>
                  <span className="text-slate-400">
                    {inputWords} words • {inputFontText.length} chars
                  </span>
                </div>
                <textarea
                  value={inputFontText}
                  onChange={(e) => setInputFontText(e.target.value)}
                  placeholder={`Paste or type ${activeModeMeta.fromLabel} text here...`}
                  className="w-full bg-slate-50 border-2 border-slate-300 rounded-xl p-4 font-mono text-sm sm:text-base h-56 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 focus:outline-none custom-scrollbar"
                ></textarea>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>Output: {activeModeMeta.toLabel}</span>
                  <span className="text-slate-400">
                    {outputWords} words • {outputFontText.length} chars
                  </span>
                </div>
                <textarea
                  value={outputFontText}
                  readOnly
                  placeholder={`Converted ${activeModeMeta.toLabel} output appears here...`}
                  className="w-full bg-slate-50 border-2 border-slate-300 rounded-xl p-4 font-mono text-sm sm:text-base h-56 focus:border-blue-600 focus:outline-none custom-scrollbar"
                ></textarea>
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-3">
              {!autoConvert && (
                <button
                  type="button"
                  onClick={handleManualConvert}
                  className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-6 py-2.5 min-h-[44px] rounded-xl shadow transition"
                >
                  <i className="fa-solid fa-bolt mr-1.5"></i> Convert Now
                </button>
              )}
              <button
                type="button"
                onClick={downloadResultTxt}
                disabled={!outputFontText}
                className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold px-5 py-2.5 min-h-[44px] rounded-xl shadow transition"
              >
                <i className="fa-solid fa-download mr-1.5"></i> Download .txt
              </button>
              <button
                type="button"
                onClick={copyConvertedText}
                disabled={!outputFontText}
                className="bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold px-6 py-2.5 min-h-[44px] rounded-xl shadow transition"
              >
                <i className="fa-regular fa-copy mr-1.5"></i> Copy Result
              </button>
            </div>
          </div>
        )}

        {selectedTool === "keyboard" && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900">Online Multilingual Virtual Keyboard</h3>
            <p className="text-sm text-slate-600">
              Type in regional Indian languages directly using mouse clicks or your physical keyboard.
            </p>
            <textarea
              value={virtualKeyInput}
              onChange={(e) => setVirtualKeyInput(e.target.value)}
              placeholder="Click virtual keys below to type..."
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-4 font-mono text-lg h-32 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            ></textarea>

            <div className="bg-slate-100 p-3 sm:p-4 rounded-xl border border-slate-300 grid grid-cols-5 sm:grid-cols-10 gap-2 text-center font-bold">
              {["क", "ख", "ग", "घ", "च", "छ", "ज", "झ", "ट", "ठ", "ड", "ढ", "त", "थ", "द", "ध", "न", "प", "फ", "ब"].map((k) => (
                <button
                  key={k}
                  onClick={() => setVirtualKeyInput((prev) => prev + k)}
                  className="bg-white p-3 rounded shadow hover:bg-blue-50 border"
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
        )}

        {selectedTool === "translator" && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900">Instant Language Translator</h3>
            <p className="text-sm text-slate-600">
              Translate sentences between English and Indian regional languages effortlessly.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Source Text (English)</label>
                <textarea
                  value={sourceTransText}
                  onChange={(e) => setSourceTransText(e.target.value)}
                  placeholder="Type text to translate..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-4 text-sm h-36 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  Translated Output (Hindi / Regional)
                </label>
                <textarea
                  value={outputTransText}
                  readOnly
                  placeholder="Translation appears here..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-4 text-sm h-36 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                ></textarea>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                onClick={performTranslation}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-xl shadow transition"
              >
                Translate Text
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default function ToolsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-500">Loading Font &amp; Typing Tools...</div>}>
      <ToolsContent />
    </Suspense>
  );
}
