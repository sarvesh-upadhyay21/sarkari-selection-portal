"use client";

import React, { useState } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { useAppShell } from "@/components/AppShell";

type ThemeKey = "blue" | "slate" | "emerald";

interface EducationItem {
  id: number;
  degree: string;
  institute: string;
  year: string;
  score: string;
}

interface ExperienceItem {
  id: number;
  role: string;
  org: string;
  duration: string;
  details: string;
}

const themeStyles: Record<
  ThemeKey,
  { label: string; primaryHex: [number, number, number]; headerBg: string; accentText: string; border: string }
> = {
  blue: {
    label: "Classic Blue",
    primaryHex: [0.12, 0.25, 0.54],
    headerBg: "bg-blue-900 text-white",
    accentText: "text-blue-800",
    border: "border-blue-800",
  },
  slate: {
    label: "Executive Slate",
    primaryHex: [0.12, 0.16, 0.23],
    headerBg: "bg-slate-900 text-white",
    accentText: "text-slate-800",
    border: "border-slate-800",
  },
  emerald: {
    label: "Modern Emerald",
    primaryHex: [0.02, 0.4, 0.3],
    headerBg: "bg-emerald-800 text-white",
    accentText: "text-emerald-800",
    border: "border-emerald-700",
  },
};

const objectivePresets = [
  {
    label: "Fresher / Govt & Office",
    text: "Dedicated and detail-oriented graduate seeking an entry-level administrative or clerical role where strong typing accuracy, computer literacy, and organizational skills contribute to team efficiency.",
  },
  {
    label: "Data Entry / Typing",
    text: "Fast and accurate bilingual typist (English & Hindi) with strong MS Office and data verification skills, aiming to deliver error-free documentation and timely reporting.",
  },
  {
    label: "IT / Technical",
    text: "Motivated Computer Science graduate with hands-on project experience in web development and databases, seeking to build reliable and user-friendly software solutions.",
  },
];

function toPdfSafeText(input: string): string {
  return input
    .replace(/[•●]/g, "-")
    .replace(/[–—]/g, "-")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function ResumeMakerTool() {
  const { triggerToast } = useAppShell();
  const [theme, setTheme] = useState<ThemeKey>("blue");
  const [mobileView, setMobileView] = useState<"edit" | "preview">("edit");
  const [downloading, setDownloading] = useState(false);

  const [fullName, setFullName] = useState("Rahul Kumar Sharma");
  const [headline, setHeadline] = useState("Graduate • Bilingual Typist & Computer Operator");
  const [email, setEmail] = useState("rahul.sharma@example.com");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [location, setLocation] = useState("Lucknow, Uttar Pradesh");
  const [objective, setObjective] = useState(objectivePresets[0].text);
  const [skillsText, setSkillsText] = useState(
    "English Typing (45 WPM), Hindi Typing (35 WPM - Mangal/KrutiDev), MS Word & Excel, Tally Prime, Data Entry"
  );
  const [languages, setLanguages] = useState("Hindi, English");
  const [certifications, setCertifications] = useState("NIELIT CCC Certified, 1-Year Diploma in Computer Applications (DCA)");

  const [education, setEducation] = useState<EducationItem[]>([
    { id: 1, degree: "Bachelor of Arts (B.A.)", institute: "University of Lucknow", year: "2024", score: "68.5%" },
    { id: 2, degree: "Intermediate (12th)", institute: "UP Board", year: "2021", score: "76.0%" },
  ]);

  const [experience, setExperience] = useState<ExperienceItem[]>([
    {
      id: 1,
      role: "Computer Operator (Intern)",
      org: "District E-Governance Center",
      duration: "Jan 2025 – Jun 2025",
      details: "Prepared official correspondence, digitized citizen records, and maintained daily Excel MIS sheets.",
    },
  ]);

  const skillsList = skillsText
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const activeTheme = themeStyles[theme];

  const downloadPdf = async () => {
    setDownloading(true);
    try {
      const pdfDoc = await PDFDocument.create();
      const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

      let page = pdfDoc.addPage([595.28, 841.89]); // A4
      const pageWidth = 595.28;
      const margin = 44;
      const maxWidth = pageWidth - margin * 2;
      const [r, g, b] = activeTheme.primaryHex;
      const accent = rgb(r, g, b);
      const dark = rgb(0.1, 0.14, 0.22);
      const muted = rgb(0.35, 0.4, 0.48);

      // Header band
      page.drawRectangle({ x: 0, y: 745, width: pageWidth, height: 97, color: accent });
      page.drawText(toPdfSafeText(fullName || "Candidate Name"), {
        x: margin,
        y: 800,
        size: 22,
        font: fontBold,
        color: rgb(1, 1, 1),
      });
      page.drawText(toPdfSafeText(headline), {
        x: margin,
        y: 780,
        size: 11,
        font: fontRegular,
        color: rgb(0.92, 0.95, 1),
      });
      const contactLine = toPdfSafeText([phone, email, location].filter(Boolean).join("  |  "));
      page.drawText(contactLine, {
        x: margin,
        y: 760,
        size: 9.5,
        font: fontRegular,
        color: rgb(0.98, 0.85, 0.35),
      });

      let y = 720;

      const ensureSpace = (needed = 60) => {
        if (y < needed) {
          page = pdfDoc.addPage([595.28, 841.89]);
          y = 795;
        }
      };

      const drawWrapped = (text: string, size: number, font: typeof fontRegular, color: ReturnType<typeof rgb>, indent = 0) => {
        const clean = toPdfSafeText(text);
        if (!clean) return;
        const words = clean.split(" ");
        let line = "";
        const widthLimit = maxWidth - indent;
        for (const word of words) {
          const testLine = line ? `${line} ${word}` : word;
          if (font.widthOfTextAtSize(testLine, size) > widthLimit && line) {
            ensureSpace(45);
            page.drawText(line, { x: margin + indent, y, size, font, color });
            y -= size * 1.45;
            line = word;
          } else {
            line = testLine;
          }
        }
        if (line) {
          ensureSpace(45);
          page.drawText(line, { x: margin + indent, y, size, font, color });
          y -= size * 1.45;
        }
      };

      const drawSectionHeader = (title: string) => {
        ensureSpace(70);
        y -= 6;
        page.drawText(title.toUpperCase(), { x: margin, y, size: 11, font: fontBold, color: accent });
        y -= 5;
        page.drawLine({
          start: { x: margin, y },
          end: { x: pageWidth - margin, y },
          thickness: 1.2,
          color: accent,
        });
        y -= 15;
      };

      if (objective.trim()) {
        drawSectionHeader("Career Objective");
        drawWrapped(objective, 10, fontRegular, dark);
        y -= 6;
      }

      if (education.length > 0) {
        drawSectionHeader("Education Qualification");
        for (const edu of education) {
          ensureSpace(55);
          page.drawText(toPdfSafeText(`${edu.degree}${edu.score ? ` - ${edu.score}` : ""}`), {
            x: margin,
            y,
            size: 10.5,
            font: fontBold,
            color: dark,
          });
          y -= 14;
          page.drawText(toPdfSafeText(`${edu.institute}${edu.year ? ` (${edu.year})` : ""}`), {
            x: margin,
            y,
            size: 9.5,
            font: fontRegular,
            color: muted,
          });
          y -= 16;
        }
      }

      if (skillsList.length > 0) {
        drawSectionHeader("Key Skills");
        drawWrapped(skillsList.join("  |  "), 10, fontRegular, dark);
        y -= 6;
      }

      if (experience.length > 0) {
        drawSectionHeader("Experience & Projects");
        for (const exp of experience) {
          ensureSpace(65);
          page.drawText(toPdfSafeText(`${exp.role} - ${exp.org}${exp.duration ? ` (${exp.duration})` : ""}`), {
            x: margin,
            y,
            size: 10.5,
            font: fontBold,
            color: dark,
          });
          y -= 14;
          drawWrapped(exp.details, 9.5, fontRegular, muted, 6);
          y -= 4;
        }
      }

      if (certifications.trim() || languages.trim()) {
        drawSectionHeader("Certifications & Languages");
        if (certifications.trim()) {
          drawWrapped(`Certifications: ${certifications}`, 9.8, fontRegular, dark);
        }
        if (languages.trim()) {
          drawWrapped(`Languages Known: ${languages}`, 9.8, fontRegular, dark);
        }
      }

      const bytes = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${(fullName || "resume").toLowerCase().replace(/[^a-z0-9]+/g, "-")}-resume.pdf`;
      anchor.click();
      URL.revokeObjectURL(url);
      triggerToast("Resume PDF downloaded successfully!");
    } catch {
      triggerToast("Could not generate PDF. Try Print / Save as PDF instead.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-black text-blue-950 sm:text-2xl">Resume Maker (रिज्यूमे मेकर & PDF)</h2>
          <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
            सरकारी/प्राइवेट नौकरी के लिए प्रोफेशनल Resume तैयार करें और तुरंत PDF में डाउनलोड करें।
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl bg-slate-100 p-1 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileView("edit")}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                mobileView === "edit" ? "bg-white text-blue-900 shadow" : "text-slate-600"
              }`}
            >
              Edit Details
            </button>
            <button
              type="button"
              onClick={() => setMobileView("preview")}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                mobileView === "preview" ? "bg-white text-blue-900 shadow" : "text-slate-600"
              }`}
            >
              Live Preview
            </button>
          </div>
          <button
            type="button"
            onClick={downloadPdf}
            disabled={downloading}
            className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-700 px-4 py-2 text-xs font-extrabold text-white shadow transition hover:brightness-105 disabled:opacity-60 sm:text-sm"
          >
            <i className="fa-solid fa-file-arrow-down"></i>
            {downloading ? "Generating PDF..." : "Download PDF"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Form Editor */}
        <div className={`space-y-4 lg:col-span-6 ${mobileView === "preview" ? "hidden lg:block" : ""}`}>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase text-slate-700">Template Color</span>
              <div className="flex gap-2">
                {(Object.keys(themeStyles) as ThemeKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTheme(key)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                      theme === key ? "bg-blue-700 text-white shadow" : "bg-white text-slate-700 ring-1 ring-slate-200"
                    }`}
                  >
                    {themeStyles[key].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name"
                aria-label="Full Name"
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-900"
              />
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                placeholder="Headline / Role"
                aria-label="Headline"
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900"
              />
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Mobile Number"
                aria-label="Mobile Number"
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                aria-label="Email Address"
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900"
              />
            </div>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="City, State"
              aria-label="Location"
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900"
            />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="res-obj" className="text-xs font-extrabold uppercase text-slate-700">
                Career Objective
              </label>
              <div className="flex flex-wrap gap-1">
                {objectivePresets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setObjective(preset.text)}
                    className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-blue-700 ring-1 ring-blue-200 hover:bg-blue-50"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
            <textarea
              id="res-obj"
              rows={3}
              value={objective}
              onChange={(e) => setObjective(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-3 text-xs leading-relaxed text-slate-800 sm:text-sm"
            />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase text-slate-700">Education</span>
              <button
                type="button"
                onClick={() =>
                  setEducation((prev) => [
                    ...prev,
                    { id: Date.now(), degree: "High School (10th)", institute: "State Board", year: "2019", score: "80%" },
                  ])
                }
                className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700 hover:bg-blue-100"
              >
                + Add Education
              </button>
            </div>
            {education.map((edu) => (
              <div key={edu.id} className="grid grid-cols-2 gap-2 rounded-xl bg-white p-3 ring-1 ring-slate-200 sm:grid-cols-[1.2fr_1.2fr_72px_72px_32px]">
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) =>
                    setEducation((prev) => prev.map((x) => (x.id === edu.id ? { ...x, degree: e.target.value } : x)))
                  }
                  placeholder="Degree / Exam"
                  className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold"
                />
                <input
                  type="text"
                  value={edu.institute}
                  onChange={(e) =>
                    setEducation((prev) => prev.map((x) => (x.id === edu.id ? { ...x, institute: e.target.value } : x)))
                  }
                  placeholder="Board / University"
                  className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                />
                <input
                  type="text"
                  value={edu.year}
                  onChange={(e) =>
                    setEducation((prev) => prev.map((x) => (x.id === edu.id ? { ...x, year: e.target.value } : x)))
                  }
                  placeholder="Year"
                  className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                />
                <input
                  type="text"
                  value={edu.score}
                  onChange={(e) =>
                    setEducation((prev) => prev.map((x) => (x.id === edu.id ? { ...x, score: e.target.value } : x)))
                  }
                  placeholder="%"
                  className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs font-bold"
                />
                <button
                  type="button"
                  onClick={() => setEducation((prev) => prev.filter((x) => x.id !== edu.id))}
                  aria-label="Remove education row"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100"
                >
                  <i className="fa-solid fa-xmark text-xs"></i>
                </button>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div>
              <label htmlFor="res-skills" className="mb-1 block text-xs font-extrabold uppercase text-slate-700">
                Skills (comma separated)
              </label>
              <input
                id="res-skills"
                type="text"
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm"
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs font-extrabold uppercase text-slate-700">Experience / Projects</span>
              <button
                type="button"
                onClick={() =>
                  setExperience((prev) => [
                    ...prev,
                    { id: Date.now(), role: "Role / Project", org: "Organization", duration: "2025", details: "Key work details..." },
                  ])
                }
                className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700 hover:bg-blue-100"
              >
                + Add Entry
              </button>
            </div>
            {experience.map((exp) => (
              <div key={exp.id} className="space-y-2 rounded-xl bg-white p-3 ring-1 ring-slate-200">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_120px_32px]">
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) =>
                      setExperience((prev) => prev.map((x) => (x.id === exp.id ? { ...x, role: e.target.value } : x)))
                    }
                    placeholder="Role / Project"
                    className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-bold"
                  />
                  <input
                    type="text"
                    value={exp.org}
                    onChange={(e) =>
                      setExperience((prev) => prev.map((x) => (x.id === exp.id ? { ...x, org: e.target.value } : x)))
                    }
                    placeholder="Organization"
                    className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    value={exp.duration}
                    onChange={(e) =>
                      setExperience((prev) => prev.map((x) => (x.id === exp.id ? { ...x, duration: e.target.value } : x)))
                    }
                    placeholder="Duration"
                    className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setExperience((prev) => prev.filter((x) => x.id !== exp.id))}
                    aria-label="Remove experience row"
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100"
                  >
                    <i className="fa-solid fa-xmark text-xs"></i>
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={exp.details}
                  onChange={(e) =>
                    setExperience((prev) => prev.map((x) => (x.id === exp.id ? { ...x, details: e.target.value } : x)))
                  }
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                />
              </div>
            ))}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="res-cert" className="mb-1 block text-xs font-bold text-slate-700">
                  Certifications
                </label>
                <input
                  id="res-cert"
                  type="text"
                  value={certifications}
                  onChange={(e) => setCertifications(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label htmlFor="res-lang" className="mb-1 block text-xs font-bold text-slate-700">
                  Languages Known
                </label>
                <input
                  id="res-lang"
                  type="text"
                  value={languages}
                  onChange={(e) => setLanguages(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Live A4 Preview */}
        <div className={`lg:col-span-6 ${mobileView === "edit" ? "hidden lg:block" : ""}`}>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
            <div className={`${activeTheme.headerBg} px-6 py-5`}>
              <h3 className="text-xl font-black tracking-tight sm:text-2xl">{fullName || "Your Name"}</h3>
              <p className="mt-0.5 text-xs font-medium text-white/90 sm:text-sm">{headline}</p>
              <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-semibold text-amber-300">
                {phone && <span><i className="fa-solid fa-phone mr-1"></i>{phone}</span>}
                {email && <span><i className="fa-solid fa-envelope mr-1"></i>{email}</span>}
                {location && <span><i className="fa-solid fa-location-dot mr-1"></i>{location}</span>}
              </div>
            </div>

            <div className="space-y-4 p-6 text-xs text-slate-700 sm:text-[13px]">
              {objective && (
                <div>
                  <h4 className={`border-b-2 ${activeTheme.border} pb-1 text-xs font-black uppercase tracking-wider ${activeTheme.accentText}`}>
                    Career Objective
                  </h4>
                  <p className="mt-2 leading-relaxed">{objective}</p>
                </div>
              )}

              {education.length > 0 && (
                <div>
                  <h4 className={`border-b-2 ${activeTheme.border} pb-1 text-xs font-black uppercase tracking-wider ${activeTheme.accentText}`}>
                    Education
                  </h4>
                  <div className="mt-2 space-y-2">
                    {education.map((edu) => (
                      <div key={edu.id} className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-bold text-slate-900">{edu.degree}</div>
                          <div className="text-slate-500">{edu.institute}</div>
                        </div>
                        <div className="text-right font-bold text-slate-800">
                          <div>{edu.score}</div>
                          <div className="text-[11px] font-medium text-slate-500">{edu.year}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {skillsList.length > 0 && (
                <div>
                  <h4 className={`border-b-2 ${activeTheme.border} pb-1 text-xs font-black uppercase tracking-wider ${activeTheme.accentText}`}>
                    Key Skills
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {skillsList.map((skill, idx) => (
                      <span key={`${skill}-${idx}`} className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-800">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {experience.length > 0 && (
                <div>
                  <h4 className={`border-b-2 ${activeTheme.border} pb-1 text-xs font-black uppercase tracking-wider ${activeTheme.accentText}`}>
                    Experience &amp; Projects
                  </h4>
                  <div className="mt-2 space-y-2.5">
                    {experience.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex justify-between gap-2 font-bold text-slate-900">
                          <span>{exp.role} — {exp.org}</span>
                          <span className="text-slate-500">{exp.duration}</span>
                        </div>
                        <p className="mt-0.5 text-slate-600">{exp.details}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(certifications || languages) && (
                <div>
                  <h4 className={`border-b-2 ${activeTheme.border} pb-1 text-xs font-black uppercase tracking-wider ${activeTheme.accentText}`}>
                    Certifications &amp; Languages
                  </h4>
                  {certifications && <p className="mt-2"><strong>Certifications:</strong> {certifications}</p>}
                  {languages && <p className="mt-1"><strong>Languages:</strong> {languages}</p>}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
