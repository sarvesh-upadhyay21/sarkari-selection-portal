"use client";

import React, { useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { useAppShell } from "@/components/AppShell";

type PdfTab = "merge" | "split" | "compress" | "jpg-to-pdf";

interface LoadedPdf {
  id: number;
  name: string;
  sizeBytes: number;
  pageCount: number;
  bytes: Uint8Array;
}

interface LoadedImage {
  id: number;
  name: string;
  url: string;
  file: File;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function triggerDownload(bytes: Uint8Array, filename: string) {
  const blob = new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function parsePageRange(input: string, maxPages: number): number[] {
  const indices = new Set<number>();
  const parts = input.split(",").map((p) => p.trim()).filter(Boolean);
  for (const part of parts) {
    if (part.includes("-")) {
      const [startStr, endStr] = part.split("-");
      const start = Math.max(1, Number(startStr));
      const end = Math.min(maxPages, Number(endStr));
      if (!Number.isNaN(start) && !Number.isNaN(end) && start <= end) {
        for (let i = start; i <= end; i++) indices.add(i - 1);
      }
    } else {
      const pageNum = Number(part);
      if (!Number.isNaN(pageNum) && pageNum >= 1 && pageNum <= maxPages) {
        indices.add(pageNum - 1);
      }
    }
  }
  return Array.from(indices).sort((a, b) => a - b);
}

export default function PdfToolsTool() {
  const { triggerToast } = useAppShell();
  const [activeTab, setActiveTab] = useState<PdfTab>("merge");
  const [busy, setBusy] = useState(false);

  // Merge state
  const mergeInputRef = useRef<HTMLInputElement>(null);
  const [mergeFiles, setMergeFiles] = useState<LoadedPdf[]>([]);

  // Split state
  const splitInputRef = useRef<HTMLInputElement>(null);
  const [splitPdf, setSplitPdf] = useState<LoadedPdf | null>(null);
  const [pageRange, setPageRange] = useState("1-2");

  // Compress state
  const compressInputRef = useRef<HTMLInputElement>(null);
  const [compressPdf, setCompressPdf] = useState<LoadedPdf | null>(null);
  const [compressedResult, setCompressedResult] = useState<{ bytes: Uint8Array; name: string } | null>(null);

  // JPG to PDF state
  const imgInputRef = useRef<HTMLInputElement>(null);
  const [images, setImages] = useState<LoadedImage[]>([]);
  const [pageSize, setPageSize] = useState<"a4" | "fit">("a4");

  const readPdfFile = async (file: File): Promise<LoadedPdf> => {
    const buffer = await file.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
    return {
      id: Date.now() + Math.random(),
      name: file.name,
      sizeBytes: file.size,
      pageCount: doc.getPageCount(),
      bytes,
    };
  };

  // --- MERGE ---
  const handleMergeUpload = async (fileList: FileList | null) => {
    if (!fileList?.length) return;
    try {
      const loaded = await Promise.all(Array.from(fileList).map(readPdfFile));
      setMergeFiles((prev) => [...prev, ...loaded]);
    } catch {
      triggerToast("Could not read one of the PDF files.");
    }
  };

  const moveMergeFile = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= mergeFiles.length) return;
    setMergeFiles((prev) => {
      const copy = [...prev];
      [copy[idx], copy[target]] = [copy[target], copy[idx]];
      return copy;
    });
  };

  const runMerge = async () => {
    if (mergeFiles.length < 2) {
      triggerToast("Upload at least 2 PDF files to merge.");
      return;
    }
    setBusy(true);
    try {
      const merged = await PDFDocument.create();
      for (const item of mergeFiles) {
        const src = await PDFDocument.load(item.bytes, { ignoreEncryption: true });
        const copied = await merged.copyPages(src, src.getPageIndices());
        copied.forEach((p) => merged.addPage(p));
      }
      const outBytes = await merged.save({ useObjectStreams: true });
      triggerDownload(outBytes, "merged-document.pdf");
      triggerToast("PDFs merged and downloaded!");
    } catch {
      triggerToast("Failed to merge PDFs.");
    } finally {
      setBusy(false);
    }
  };

  // --- SPLIT ---
  const handleSplitUpload = async (file: File | undefined) => {
    if (!file) return;
    try {
      const loaded = await readPdfFile(file);
      setSplitPdf(loaded);
      setPageRange(loaded.pageCount > 1 ? `1-${Math.min(2, loaded.pageCount)}` : "1");
    } catch {
      triggerToast("Could not read PDF file.");
    }
  };

  const runSplitRange = async () => {
    if (!splitPdf) return;
    const indices = parsePageRange(pageRange, splitPdf.pageCount);
    if (!indices.length) {
      triggerToast(`Enter valid pages between 1 and ${splitPdf.pageCount}.`);
      return;
    }
    setBusy(true);
    try {
      const src = await PDFDocument.load(splitPdf.bytes, { ignoreEncryption: true });
      const out = await PDFDocument.create();
      const copied = await out.copyPages(src, indices);
      copied.forEach((p) => out.addPage(p));
      const outBytes = await out.save({ useObjectStreams: true });
      triggerDownload(outBytes, `split-${splitPdf.name}`);
      triggerToast(`Extracted ${indices.length} page(s) to PDF!`);
    } catch {
      triggerToast("Failed to split PDF.");
    } finally {
      setBusy(false);
    }
  };

  // --- COMPRESS ---
  const handleCompressUpload = async (file: File | undefined) => {
    if (!file) return;
    try {
      const loaded = await readPdfFile(file);
      setCompressPdf(loaded);
      setCompressedResult(null);
    } catch {
      triggerToast("Could not read PDF file.");
    }
  };

  const runCompress = async () => {
    if (!compressPdf) return;
    setBusy(true);
    try {
      const src = await PDFDocument.load(compressPdf.bytes, { ignoreEncryption: true });
      const optimized = await PDFDocument.create();
      const copied = await optimized.copyPages(src, src.getPageIndices());
      copied.forEach((p) => optimized.addPage(p));
      optimized.setTitle("");
      optimized.setAuthor("");
      optimized.setSubject("");
      optimized.setKeywords([]);
      optimized.setProducer("Sarkari Selection PDF Tool");
      const outBytes = await optimized.save({ useObjectStreams: true, addDefaultPage: false });
      setCompressedResult({ bytes: outBytes, name: `compressed-${compressPdf.name}` });
      triggerToast("PDF optimization complete!");
    } catch {
      triggerToast("Failed to compress PDF.");
    } finally {
      setBusy(false);
    }
  };

  // --- JPG TO PDF ---
  const handleImagesUpload = (fileList: FileList | null) => {
    if (!fileList?.length) return;
    const next: LoadedImage[] = Array.from(fileList)
      .filter((f) => f.type.startsWith("image/"))
      .map((file) => ({
        id: Date.now() + Math.random(),
        name: file.name,
        url: URL.createObjectURL(file),
        file,
      }));
    setImages((prev) => [...prev, ...next]);
  };

  const runImagesToPdf = async () => {
    if (!images.length) {
      triggerToast("Upload at least 1 JPG or PNG image.");
      return;
    }
    setBusy(true);
    try {
      const pdfDoc = await PDFDocument.create();
      for (const item of images) {
        const buffer = await item.file.arrayBuffer();
        const isPng = item.file.type === "image/png";
        let embedded;
        if (isPng) {
          embedded = await pdfDoc.embedPng(buffer);
        } else if (item.file.type === "image/jpeg") {
          embedded = await pdfDoc.embedJpg(buffer);
        } else {
          // Convert WebP / other browser formats via canvas to JPEG
          const bmp = await createImageBitmap(item.file);
          const canvas = document.createElement("canvas");
          canvas.width = bmp.width;
          canvas.height = bmp.height;
          canvas.getContext("2d")?.drawImage(bmp, 0, 0);
          const jpgBlob: Blob | null = await new Promise((res) => canvas.toBlob(res, "image/jpeg", 0.92));
          if (!jpgBlob) continue;
          embedded = await pdfDoc.embedJpg(await jpgBlob.arrayBuffer());
        }

        if (pageSize === "fit") {
          const page = pdfDoc.addPage([embedded.width, embedded.height]);
          page.drawImage(embedded, { x: 0, y: 0, width: embedded.width, height: embedded.height });
        } else {
          const a4W = 595.28;
          const a4H = 841.89;
          const margin = 24;
          const page = pdfDoc.addPage([a4W, a4H]);
          const maxW = a4W - margin * 2;
          const maxH = a4H - margin * 2;
          const scale = Math.min(maxW / embedded.width, maxH / embedded.height);
          const drawW = embedded.width * scale;
          const drawH = embedded.height * scale;
          page.drawImage(embedded, {
            x: (a4W - drawW) / 2,
            y: (a4H - drawH) / 2,
            width: drawW,
            height: drawH,
          });
        }
      }
      const outBytes = await pdfDoc.save({ useObjectStreams: true });
      triggerDownload(outBytes, "images-to-pdf.pdf");
      triggerToast("Images converted to PDF!");
    } catch {
      triggerToast("Failed to convert images to PDF.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-black text-blue-950 sm:text-2xl">PDF Tools (Merge, Split, Compress &amp; JPG to PDF)</h2>
          <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
            100% सुरक्षित ब्राउज़र-आधारित PDF टूल्स — आपकी फाइलें आपके डिवाइस से बाहर नहीं जातीं।
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "merge" as PdfTab, label: "Merge PDF", icon: "fa-object-group" },
            { id: "split" as PdfTab, label: "Split PDF", icon: "fa-scissors" },
            { id: "compress" as PdfTab, label: "Compress PDF", icon: "fa-compress" },
            { id: "jpg-to-pdf" as PdfTab, label: "JPG to PDF", icon: "fa-file-image" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                activeTab === tab.id
                  ? "bg-blue-700 text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <i className={`fa-solid ${tab.icon}`}></i> {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* MERGE PDF */}
      {activeTab === "merge" && (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
          <input
            ref={mergeInputRef}
            type="file"
            accept="application/pdf"
            multiple
            onChange={(e) => handleMergeUpload(e.target.files)}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => mergeInputRef.current?.click()}
            className="flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-blue-300 bg-white p-6 text-center transition hover:border-blue-500 hover:bg-blue-50/40"
          >
            <i className="fa-solid fa-file-circle-plus text-3xl text-blue-600"></i>
            <span className="text-sm font-extrabold text-blue-950">Click to Select Multiple PDF Files</span>
            <span className="text-xs text-slate-500">Reorder files below before merging</span>
          </button>

          {mergeFiles.length > 0 && (
            <div className="space-y-2">
              {mergeFiles.map((file, idx) => (
                <div key={file.id} className="flex items-center justify-between gap-3 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200">
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-bold text-slate-900">
                      {idx + 1}. {file.name}
                    </div>
                    <div className="text-xs text-slate-500">
                      {file.pageCount} page(s) • {formatSize(file.sizeBytes)}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveMergeFile(idx, -1)}
                      aria-label="Move up"
                      className="rounded-lg bg-slate-100 p-2 text-xs text-slate-700 hover:bg-slate-200"
                    >
                      <i className="fa-solid fa-arrow-up"></i>
                    </button>
                    <button
                      type="button"
                      onClick={() => moveMergeFile(idx, 1)}
                      aria-label="Move down"
                      className="rounded-lg bg-slate-100 p-2 text-xs text-slate-700 hover:bg-slate-200"
                    >
                      <i className="fa-solid fa-arrow-down"></i>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMergeFiles((prev) => prev.filter((x) => x.id !== file.id))}
                      aria-label="Remove file"
                      className="rounded-lg bg-rose-50 p-2 text-xs text-rose-600 hover:bg-rose-100"
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={runMerge}
                disabled={busy}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-700 px-5 py-2.5 text-sm font-extrabold text-white shadow-md hover:brightness-105 disabled:opacity-60"
              >
                <i className="fa-solid fa-object-group"></i> {busy ? "Merging..." : `Merge ${mergeFiles.length} PDFs & Download`}
              </button>
            </div>
          )}
        </div>
      )}

      {/* SPLIT PDF */}
      {activeTab === "split" && (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
          <input
            ref={splitInputRef}
            type="file"
            accept="application/pdf"
            onChange={(e) => handleSplitUpload(e.target.files?.[0])}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => splitInputRef.current?.click()}
            className="flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-blue-300 bg-white p-6 text-center transition hover:border-blue-500 hover:bg-blue-50/40"
          >
            <i className="fa-solid fa-scissors text-3xl text-blue-600"></i>
            <span className="text-sm font-extrabold text-blue-950">
              {splitPdf ? `${splitPdf.name} (${splitPdf.pageCount} pages)` : "Select a PDF File to Split"}
            </span>
          </button>

          {splitPdf && (
            <div className="grid grid-cols-1 gap-3 rounded-xl bg-white p-4 ring-1 ring-slate-200 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <label htmlFor="split-range" className="mb-1 block text-xs font-bold text-slate-700">
                  Page Range to Extract (Total {splitPdf.pageCount} pages, e.g. 1-3, 5)
                </label>
                <input
                  id="split-range"
                  type="text"
                  value={pageRange}
                  onChange={(e) => setPageRange(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-bold text-slate-900"
                />
              </div>
              <button
                type="button"
                onClick={runSplitRange}
                disabled={busy}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-2 text-sm font-extrabold text-white shadow hover:bg-blue-800 disabled:opacity-60"
              >
                <i className="fa-solid fa-download"></i> Extract &amp; Download
              </button>
            </div>
          )}
        </div>
      )}

      {/* COMPRESS PDF */}
      {activeTab === "compress" && (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
          <input
            ref={compressInputRef}
            type="file"
            accept="application/pdf"
            onChange={(e) => handleCompressUpload(e.target.files?.[0])}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => compressInputRef.current?.click()}
            className="flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-blue-300 bg-white p-6 text-center transition hover:border-blue-500 hover:bg-blue-50/40"
          >
            <i className="fa-solid fa-compress text-3xl text-blue-600"></i>
            <span className="text-sm font-extrabold text-blue-950">
              {compressPdf ? `${compressPdf.name} (${formatSize(compressPdf.sizeBytes)})` : "Select a PDF File to Optimize / Compress"}
            </span>
            <span className="text-xs text-slate-500">Uses PDF object-stream packing &amp; strips redundant metadata</span>
          </button>

          {compressPdf && (
            <div className="space-y-3 rounded-xl bg-white p-4 ring-1 ring-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-bold text-slate-700">
                  Original Size: <span className="text-blue-950">{formatSize(compressPdf.sizeBytes)}</span> •{" "}
                  {compressPdf.pageCount} page(s)
                </div>
                <button
                  type="button"
                  onClick={runCompress}
                  disabled={busy}
                  className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-xs font-extrabold text-white hover:bg-blue-800 disabled:opacity-60 sm:text-sm"
                >
                  <i className="fa-solid fa-wand-magic-sparkles"></i> {busy ? "Optimizing..." : "Optimize PDF"}
                </button>
              </div>

              {compressedResult && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-emerald-50 p-3.5 text-emerald-950 ring-1 ring-emerald-200">
                  <div className="text-xs font-bold sm:text-sm">
                    Optimized Size: <strong>{formatSize(compressedResult.bytes.length)}</strong>{" "}
                    {compressedResult.bytes.length < compressPdf.sizeBytes && (
                      <span className="ml-1 rounded-full bg-emerald-600 px-2 py-0.5 text-[11px] text-white">
                        Saved{" "}
                        {(((compressPdf.sizeBytes - compressedResult.bytes.length) / compressPdf.sizeBytes) * 100).toFixed(1)}%
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => triggerDownload(compressedResult.bytes, compressedResult.name)}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-extrabold text-white hover:bg-emerald-800"
                  >
                    <i className="fa-solid fa-download"></i> Download Optimized PDF
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* JPG TO PDF */}
      {activeTab === "jpg-to-pdf" && (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
          <input
            ref={imgInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={(e) => handleImagesUpload(e.target.files)}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => imgInputRef.current?.click()}
            className="flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-blue-300 bg-white p-6 text-center transition hover:border-blue-500 hover:bg-blue-50/40"
          >
            <i className="fa-solid fa-images text-3xl text-blue-600"></i>
            <span className="text-sm font-extrabold text-blue-950">Select JPG, PNG, or WebP Images</span>
            <span className="text-xs text-slate-500">Combine marksheets, certificates, or notes into a single PDF</span>
          </button>

          {images.length > 0 && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white p-3 ring-1 ring-slate-200">
                <span className="text-xs font-bold text-slate-700">{images.length} image(s) ready</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setPageSize("a4")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                      pageSize === "a4" ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    A4 Page
                  </button>
                  <button
                    type="button"
                    onClick={() => setPageSize("fit")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                      pageSize === "fit" ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    Fit to Image
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {images.map((img, i) => (
                  <div key={img.id} className="relative overflow-hidden rounded-xl bg-white p-2 shadow-sm ring-1 ring-slate-200">
                    <img src={img.url} alt={img.name} className="h-28 w-full rounded-lg object-cover" />
                    <div className="mt-1.5 truncate text-[11px] font-bold text-slate-700">
                      {i + 1}. {img.name}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        URL.revokeObjectURL(img.url);
                        setImages((prev) => prev.filter((x) => x.id !== img.id));
                      }}
                      aria-label="Remove image"
                      className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-rose-600 text-[10px] text-white shadow"
                    >
                      <i className="fa-solid fa-xmark"></i>
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={runImagesToPdf}
                disabled={busy}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-700 px-5 py-2.5 text-sm font-extrabold text-white shadow-md hover:brightness-105 disabled:opacity-60"
              >
                <i className="fa-solid fa-file-pdf"></i> {busy ? "Creating PDF..." : `Convert ${images.length} Image(s) to PDF`}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
