"use client";

import React, { useEffect, useRef, useState } from "react";
import { useAppShell } from "@/components/AppShell";

interface ExamPreset {
  id: string;
  label: string;
  kind: "photo" | "signature";
  width: number;
  height: number;
  maxKb: number;
}

const presets: ExamPreset[] = [
  { id: "ssc-photo", label: "SSC Photo (350×450, ≤45 KB)", kind: "photo", width: 350, height: 450, maxKb: 45 },
  { id: "ssc-sign", label: "SSC Signature (400×200, ≤20 KB)", kind: "signature", width: 400, height: 200, maxKb: 20 },
  { id: "upsc-photo", label: "UPSC Photo (350×350, ≤250 KB)", kind: "photo", width: 350, height: 350, maxKb: 250 },
  { id: "rrb-photo", label: "Railway RRB Photo (200×230, ≤45 KB)", kind: "photo", width: 200, height: 230, maxKb: 45 },
  { id: "uppsc-sign", label: "State PSC Signature (140×60, ≤20 KB)", kind: "signature", width: 140, height: 60, maxKb: 20 },
];

function canvasToBlob(canvas: HTMLCanvasElement, mime: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), mime, quality));
}

export default function PhotoSignatureResizerTool() {
  const { triggerToast } = useAppShell();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [sourceInfo, setSourceInfo] = useState<{ width: number; height: number; kb: number; name: string } | null>(null);

  const [selectedPreset, setSelectedPreset] = useState("ssc-photo");
  const [width, setWidth] = useState(350);
  const [height, setHeight] = useState(450);
  const [maxKb, setMaxKb] = useState(45);
  const [fitMode, setFitMode] = useState<"cover" | "contain">("cover");
  const [enhanceContrast, setEnhanceContrast] = useState(false);

  // Optional SSC / Police name + date strip on photo
  const [addNameDate, setAddNameDate] = useState(false);
  const [candidateName, setCandidateName] = useState("");
  const [photoDate, setPhotoDate] = useState("");

  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [outputKb, setOutputKb] = useState<number | null>(null);
  const [processing, setProcessing] = useState(false);

  const applyPreset = (presetId: string) => {
    const found = presets.find((p) => p.id === presetId);
    if (!found) return;
    setSelectedPreset(found.id);
    setWidth(found.width);
    setHeight(found.height);
    setMaxKb(found.maxKb);
    setFitMode(found.kind === "signature" ? "contain" : "cover");
    setEnhanceContrast(found.kind === "signature");
    if (found.kind === "signature") setAddNameDate(false);
  };

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      triggerToast("Please select a JPG, PNG, or WebP image.");
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setSourceUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      setSourceInfo({
        width: img.naturalWidth,
        height: img.naturalHeight,
        kb: Number((file.size / 1024).toFixed(1)),
        name: file.name,
      });
    };
    img.src = url;
  };

  useEffect(() => {
    if (!sourceUrl) return;
    let cancelled = false;

    const processImage = async () => {
      setProcessing(true);
      const img = new Image();
      img.src = sourceUrl;
      await new Promise((resolve) => {
        img.onload = resolve;
      });
      if (cancelled) return;

      const targetW = Math.max(40, Math.min(2400, Number(width) || 350));
      const targetH = Math.max(40, Math.min(2400, Number(height) || 450));

      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, targetW, targetH);

      if (enhanceContrast) {
        ctx.filter = "contrast(1.35) brightness(1.06)";
      }

      const stripHeight = addNameDate && (candidateName.trim() || photoDate.trim()) ? Math.max(36, Math.round(targetH * 0.16)) : 0;
      const drawAreaH = targetH - stripHeight;

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const areaRatio = targetW / drawAreaH;

      let sx = 0;
      let sy = 0;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;
      let dx = 0;
      let dy = 0;
      let dw = targetW;
      let dh = drawAreaH;

      if (fitMode === "cover") {
        if (imgRatio > areaRatio) {
          sw = img.naturalHeight * areaRatio;
          sx = (img.naturalWidth - sw) / 2;
        } else {
          sh = img.naturalWidth / areaRatio;
          sy = (img.naturalHeight - sh) / 2;
        }
      } else {
        if (imgRatio > areaRatio) {
          dh = targetW / imgRatio;
          dy = (drawAreaH - dh) / 2;
        } else {
          dw = drawAreaH * imgRatio;
          dx = (targetW - dw) / 2;
        }
      }

      ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
      ctx.filter = "none";

      if (stripHeight > 0) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, drawAreaH, targetW, stripHeight);
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, drawAreaH);
        ctx.lineTo(targetW, drawAreaH);
        ctx.stroke();

        ctx.fillStyle = "#0f172a";
        ctx.textAlign = "center";
        const fontSize = Math.max(10, Math.round(stripHeight * 0.34));
        ctx.font = `bold ${fontSize}px Arial, sans-serif`;
        const line1 = candidateName.trim().toUpperCase();
        const line2 = photoDate.trim() ? `DOP: ${photoDate.trim()}` : "";
        if (line1 && line2) {
          ctx.fillText(line1, targetW / 2, drawAreaH + stripHeight * 0.44, targetW - 12);
          ctx.fillText(line2, targetW / 2, drawAreaH + stripHeight * 0.84, targetW - 12);
        } else {
          ctx.fillText(line1 || line2, targetW / 2, drawAreaH + stripHeight * 0.62, targetW - 12);
        }
      }

      // Binary search JPEG quality to meet target maxKb
      const targetBytes = Math.max(5, Number(maxKb) || 45) * 1024;
      let low = 0.08;
      let high = 0.96;
      let bestBlob = await canvasToBlob(canvas, "image/jpeg", 0.92);

      if (bestBlob && bestBlob.size > targetBytes) {
        for (let i = 0; i < 8; i++) {
          const mid = (low + high) / 2;
          const probe = await canvasToBlob(canvas, "image/jpeg", mid);
          if (!probe) break;
          if (probe.size <= targetBytes) {
            bestBlob = probe;
            low = mid;
          } else {
            high = mid;
          }
        }
        // Fallback lowest quality if still above target
        if (bestBlob && bestBlob.size > targetBytes) {
          const minBlob = await canvasToBlob(canvas, "image/jpeg", 0.06);
          if (minBlob) bestBlob = minBlob;
        }
      }

      if (cancelled || !bestBlob) return;
      const nextUrl = URL.createObjectURL(bestBlob);
      setOutputUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return nextUrl;
      });
      setOutputKb(Number((bestBlob.size / 1024).toFixed(1)));
      setProcessing(false);
    };

    processImage();
    return () => {
      cancelled = true;
    };
  }, [sourceUrl, width, height, maxKb, fitMode, enhanceContrast, addNameDate, candidateName, photoDate]);

  const downloadOutput = () => {
    if (!outputUrl) return;
    const anchor = document.createElement("a");
    anchor.href = outputUrl;
    anchor.download = `${selectedPreset}-${width}x${height}.jpg`;
    anchor.click();
    triggerToast("Resized image downloaded!");
  };

  return (
    <div className="space-y-5">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-xl font-black text-blue-950 sm:text-2xl">
          Photo &amp; Signature Resizer (सरकारी फॉर्म फोटो/हस्ताक्षर टूल)
        </h2>
        <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
          SSC, UPSC, Railway व State Govt फॉर्म के लिए फोटो और Signature को सटीक KB और Dimensions में तैयार करें।
        </p>
      </div>

      {/* Exam Presets */}
      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => applyPreset(preset.id)}
            className={`rounded-xl px-3 py-2 text-xs font-extrabold transition ${
              selectedPreset === preset.id
                ? "bg-blue-700 text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-800"
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 lg:col-span-5">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => handleFile(e.target.files?.[0])}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-blue-300 bg-white p-5 text-center transition hover:border-blue-500 hover:bg-blue-50/40"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-lg text-blue-700">
              <i className="fa-solid fa-cloud-arrow-up"></i>
            </span>
            <span className="text-sm font-extrabold text-blue-950">
              {sourceInfo ? `Selected: ${sourceInfo.name}` : "Click to Upload Photo or Signature"}
            </span>
            <span className="text-xs text-slate-500">
              {sourceInfo ? `Original: ${sourceInfo.width}×${sourceInfo.height}px • ${sourceInfo.kb} KB` : "Supports JPG, PNG, WebP (100% private in browser)"}
            </span>
          </button>

          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label htmlFor="res-w" className="mb-1 block text-[11px] font-bold text-slate-600">
                Width (px)
              </label>
              <input
                id="res-w"
                type="number"
                min={40}
                max={2400}
                value={width}
                onChange={(e) => setWidth(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-900"
              />
            </div>
            <div>
              <label htmlFor="res-h" className="mb-1 block text-[11px] font-bold text-slate-600">
                Height (px)
              </label>
              <input
                id="res-h"
                type="number"
                min={40}
                max={2400}
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-900"
              />
            </div>
            <div>
              <label htmlFor="res-kb" className="mb-1 block text-[11px] font-bold text-slate-600">
                Max KB
              </label>
              <input
                id="res-kb"
                type="number"
                min={5}
                max={1000}
                value={maxKb}
                onChange={(e) => setMaxKb(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-900"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFitMode("cover")}
              className={`flex-1 rounded-xl px-3 py-2 text-xs font-bold transition ${
                fitMode === "cover" ? "bg-blue-700 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"
              }`}
            >
              Fill / Crop (Photo)
            </button>
            <button
              type="button"
              onClick={() => setFitMode("contain")}
              className={`flex-1 rounded-xl px-3 py-2 text-xs font-bold transition ${
                fitMode === "contain" ? "bg-blue-700 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"
              }`}
            >
              Fit White BG (Signature)
            </button>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 rounded-xl bg-white p-3 ring-1 ring-slate-200">
            <input
              type="checkbox"
              checked={enhanceContrast}
              onChange={(e) => setEnhanceContrast(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-600"
            />
            <span className="text-xs font-bold text-slate-800">Boost Ink Contrast (Recommended for Signatures)</span>
          </label>

          <div className="space-y-2.5 rounded-xl bg-white p-3 ring-1 ring-slate-200">
            <label className="flex cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                checked={addNameDate}
                onChange={(e) => setAddNameDate(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-600"
              />
              <span className="text-xs font-bold text-slate-800">Add Name &amp; Date Strip on Photo (SSC/Police)</span>
            </label>
            {addNameDate && (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  placeholder="Candidate Name"
                  className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold"
                />
                <input
                  type="text"
                  value={photoDate}
                  onChange={(e) => setPhotoDate(e.target.value)}
                  placeholder="Date (e.g. 04-12-2026)"
                  className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold"
                />
              </div>
            )}
          </div>
        </div>

        {/* Output Preview */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-7">
          {!outputUrl ? (
            <div className="flex min-h-[260px] flex-col items-center justify-center rounded-xl bg-slate-50 p-6 text-center text-slate-500">
              <i className="fa-regular fa-image mb-3 text-4xl text-slate-300"></i>
              <p className="text-sm font-bold text-slate-700">Live Resized Preview Appears Here</p>
              <p className="mt-1 text-xs">Select an exam preset and upload your photo or signature to begin.</p>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="text-xs font-bold text-slate-600">
                  Output: <span className="text-blue-950">{width} × {height} px</span> •{" "}
                  <span className={outputKb && outputKb <= maxKb ? "text-emerald-700" : "text-amber-700"}>
                    {processing ? "Optimizing..." : `${outputKb} KB`}
                  </span>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black text-emerald-800">
                  Target ≤ {maxKb} KB
                </span>
              </div>

              <div className="my-5 flex flex-1 items-center justify-center rounded-xl bg-slate-100 p-4">
                <img
                  src={outputUrl}
                  alt="Resized photo or signature preview"
                  className="max-h-72 rounded border border-slate-300 bg-white shadow-md object-contain"
                />
              </div>

              <button
                type="button"
                onClick={downloadOutput}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-700 px-5 py-2.5 text-sm font-extrabold text-white shadow-md transition hover:brightness-105"
              >
                <i className="fa-solid fa-download"></i> Download Resized JPG ({outputKb} KB)
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
