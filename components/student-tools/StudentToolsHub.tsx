"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import AgeCalculatorTool from "./AgeCalculatorTool";
import PercentageCalculatorTool from "./PercentageCalculatorTool";
import CgpaCalculatorTool from "./CgpaCalculatorTool";
import ResumeMakerTool from "./ResumeMakerTool";
import PhotoSignatureResizerTool from "./PhotoSignatureResizerTool";
import PdfToolsTool from "./PdfToolsTool";

export type StudentToolId = "age" | "percentage" | "cgpa" | "resume" | "resizer" | "pdf";

interface ToolMeta {
  id: StudentToolId;
  number: string;
  title: string;
  subtitle: string;
  icon: string;
  accent: string;
  activeBg: string;
}

const toolsList: ToolMeta[] = [
  {
    id: "age",
    number: "01",
    title: "Age Calculator",
    subtitle: "जन्मतिथि से वर्ष, महीने, दिन और Cutoff तिथि पर आयु।",
    icon: "fa-calendar-check",
    accent: "bg-blue-100 text-blue-700",
    activeBg: "from-blue-600 to-blue-800",
  },
  {
    id: "percentage",
    number: "02",
    title: "Percentage Calculator",
    subtitle: "प्राप्तांक, कुल अंक और प्रतिशत की सटीक गणना।",
    icon: "fa-percent",
    accent: "bg-emerald-100 text-emerald-700",
    activeBg: "from-emerald-600 to-green-700",
  },
  {
    id: "cgpa",
    number: "03",
    title: "CGPA to Percentage",
    subtitle: "CGPA, SGPA, GPA और प्रतिशत कन्वर्ट करें।",
    icon: "fa-graduation-cap",
    accent: "bg-indigo-100 text-indigo-700",
    activeBg: "from-indigo-600 to-blue-800",
  },
  {
    id: "resume",
    number: "04",
    title: "Resume Maker",
    subtitle: "अपना Resume बनाकर तुरंत PDF डाउनलोड करें।",
    icon: "fa-file-lines",
    accent: "bg-amber-100 text-amber-700",
    activeBg: "from-amber-500 to-orange-600",
  },
  {
    id: "resizer",
    number: "05",
    title: "Photo & Signature Resizer",
    subtitle: "सरकारी फॉर्म के लिए फोटो/साइन KB और Size तैयार करें।",
    icon: "fa-image",
    accent: "bg-rose-100 text-rose-700",
    activeBg: "from-rose-600 to-red-700",
  },
  {
    id: "pdf",
    number: "06",
    title: "PDF Tools",
    subtitle: "PDF Merge, Split, Compress और JPG to PDF।",
    icon: "fa-file-pdf",
    accent: "bg-purple-100 text-purple-700",
    activeBg: "from-purple-600 to-indigo-700",
  },
];

export default function StudentToolsHub() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const toolParam = searchParams.get("tool") as StudentToolId | null;

  const [activeTool, setActiveTool] = useState<StudentToolId>("age");

  useEffect(() => {
    if (toolParam && toolsList.some((t) => t.id === toolParam)) {
      setActiveTool(toolParam);
    }
  }, [toolParam]);

  const selectTool = (id: StudentToolId) => {
    setActiveTool(id);
    router.replace(`/student-tools?tool=${id}`, { scroll: false });
  };

  return (
    <div className="space-y-5">
      {/* Compact Header Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950 via-blue-800 to-blue-700 px-5 py-5 text-white shadow-lg sm:px-7 sm:py-6">
        <div className="pointer-events-none absolute -right-8 -top-8 text-[7rem] text-white/5" aria-hidden="true">
          <i className="fa-solid fa-screwdriver-wrench"></i>
        </div>
        <div className="relative flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-0.5 text-[11px] font-black uppercase tracking-wider text-blue-950">
              <i className="fa-solid fa-toolbox"></i> Student Utility Tools
            </span>
            <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
              Free Exam &amp; Career Tools for Students
            </h1>
            <p className="mt-1 max-w-2xl text-xs text-blue-100 sm:text-sm">
              Age Calculator, Percentage &amp; CGPA Converter, Resume Maker, Govt Photo/Signature Resizer, and PDF Tools — all 100% free &amp; instant.
            </p>
          </div>
          <div className="hidden shrink-0 rounded-xl bg-white/10 px-4 py-2.5 text-right backdrop-blur-sm md:block">
            <div className="text-[11px] font-bold uppercase text-amber-300">6 Essential Tools</div>
            <div className="text-sm font-black text-white">Fast • Private • No Login</div>
          </div>
        </div>
      </section>

      {/* Interactive Tool Selector Grid */}
      <section aria-label="Select a student tool">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {toolsList.map((tool) => {
            const isActive = activeTool === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => selectTool(tool.id)}
                className={`group flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                  isActive
                    ? `border-transparent bg-gradient-to-r ${tool.activeBg} text-white shadow-md -translate-y-0.5`
                    : "border-slate-200 bg-white text-slate-900 shadow-sm hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
                }`}
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg transition ${
                    isActive ? "bg-white/20 text-white" : `${tool.accent} group-hover:scale-105`
                  }`}
                >
                  <i className={`fa-solid ${tool.icon}`} aria-hidden="true"></i>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-black sm:text-base">{tool.title}</span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[10px] font-black ${
                        isActive ? "bg-amber-300 text-blue-950" : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {tool.number}
                    </span>
                  </span>
                  <span className={`mt-0.5 block line-clamp-1 text-xs ${isActive ? "text-white/90" : "text-slate-600"}`}>
                    {tool.subtitle}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Tool Workspace */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        {activeTool === "age" && <AgeCalculatorTool />}
        {activeTool === "percentage" && <PercentageCalculatorTool />}
        {activeTool === "cgpa" && <CgpaCalculatorTool />}
        {activeTool === "resume" && <ResumeMakerTool />}
        {activeTool === "resizer" && <PhotoSignatureResizerTool />}
        {activeTool === "pdf" && <PdfToolsTool />}
      </section>
    </div>
  );
}
