import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "RV Typing • Sarkari Selection",
  description: "RV Typing: Timed multilingual typing tests, exam simulator, typing tutors, font tools, and word arcade games.",
};

const features = [
  {
    title: "Typing Tests",
    description: "Timed English, Hindi, Punjabi and Marathi practice with speed and accuracy results.",
    href: "/typing-test",
    icon: "fa-stopwatch",
    color: "blue",
  },
  {
    title: "Exam Simulator",
    description: "Practice typing and exam patterns with the available recruitment simulations.",
    href: "/exam-mode",
    icon: "fa-graduation-cap",
    color: "amber",
  },
  {
    title: "Typing Tutor",
    description: "Build keyboard skills with guided English and Hindi typing lessons.",
    href: "/typing-tutor",
    icon: "fa-chalkboard-user",
    color: "emerald",
  },
  {
    title: "Typing Tools",
    description: "Use the existing keyboard, transliteration, and font conversion tools.",
    href: "/tools",
    icon: "fa-screwdriver-wrench",
    color: "violet",
  },
  {
    title: "Tank Defender Game",
    description: "Lock onto incoming enemy words and defend your base with fast typing.",
    href: "/tank-game",
    icon: "fa-crosshairs",
    color: "emerald",
  },
  {
    title: "Car Race Typing",
    description: "Race your turbo car against AI competitors by typing fast and cleanly.",
    href: "/car-race",
    icon: "fa-flag-checkered",
    color: "amber",
  },
  {
    title: "Word Blaster",
    description: "Improve typing reflexes with a quick keyboard game.",
    href: "/word-blaster",
    icon: "fa-gamepad",
    color: "rose",
  },
  {
    title: "Guides & FAQ",
    description: "Browse typing guidance and answers to common questions.",
    href: "/blog",
    icon: "fa-circle-question",
    color: "cyan",
  },
];

const colorClasses: Record<string, string> = {
  blue: "bg-blue-100 text-blue-700 group-hover:bg-blue-600",
  amber: "bg-amber-100 text-amber-700 group-hover:bg-amber-500",
  emerald: "bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600",
  violet: "bg-violet-100 text-violet-700 group-hover:bg-violet-600",
  rose: "bg-rose-100 text-rose-700 group-hover:bg-rose-600",
  cyan: "bg-cyan-100 text-cyan-700 group-hover:bg-cyan-600",
};

export default function TypingHubPage() {
  return (
    <div className="space-y-4 sm:space-y-5">
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 px-4 py-5 text-white shadow-xl sm:rounded-3xl sm:px-7 sm:py-6 lg:px-8 lg:py-6">
        <div className="pointer-events-none absolute -right-8 -top-8 text-[7.5rem] text-white/5 sm:-right-10 sm:-top-10 sm:text-[9rem]" aria-hidden="true">
          <i className="fa-solid fa-keyboard"></i>
        </div>
        <div className="relative max-w-3xl">
          <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-100 sm:text-xs">RV Typing</span>
          <h1 className="mt-2.5 text-2xl font-black leading-tight sm:text-3xl lg:text-4xl">RV Typing — tools for every step of your preparation</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-blue-100 sm:text-base">
            Practice, prepare for typing exams, learn a new layout, or use the tools already available on Sarkari Selection.
          </p>
          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
            <Link href="/Typing/English-Typing-Test" className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-blue-950 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-300 hover:shadow-lg active:translate-y-0 active:scale-[0.98] sm:w-auto sm:px-5 sm:py-2.5 sm:text-sm">
              <i className="fa-solid fa-play" aria-hidden="true"></i> Start English Test
            </Link>
            <Link href="/Typing/HindiMangalTyping" className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/15 px-4 py-2 text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/25 sm:w-auto sm:px-4 sm:py-2.5 sm:text-sm">
              <i className="fa-solid fa-language" aria-hidden="true"></i> Hindi Mangal
            </Link>
            <Link href="/Typing/HindiKrutiDevTyping" className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/15 px-4 py-2 text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/25 sm:w-auto sm:px-4 sm:py-2.5 sm:text-sm">
              <i className="fa-solid fa-font" aria-hidden="true"></i> Hindi KrutiDev
            </Link>
            <Link href="/exam-mode" className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-emerald-300/40 bg-emerald-500/20 px-4 py-2 text-xs font-bold text-emerald-100 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-500/30 sm:w-auto sm:px-4 sm:py-2.5 sm:text-sm">
              <i className="fa-solid fa-bullhorn" aria-hidden="true"></i> Exam Simulator
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Popular exam typing patterns" className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {[
          { label: "SSC CGL / CHSL", sub: "35 WPM • 15 Min", href: "/exam-mode", icon: "fa-building-columns", badge: "bg-blue-50 text-blue-700 border-blue-200" },
          { label: "UPSSSC / State", sub: "Hindi 25 WPM • 5 Min", href: "/exam-mode", icon: "fa-landmark", badge: "bg-amber-50 text-amber-800 border-amber-200" },
          { label: "High Court Clerk", sub: "English & Hindi", href: "/exam-mode", icon: "fa-scale-balanced", badge: "bg-emerald-50 text-emerald-700 border-emerald-200" },
          { label: "Font Converter", sub: "Mangal ↔ KrutiDev", href: "/hindi-mangal-to-krutidev-font-converter", icon: "fa-right-left", badge: "bg-purple-50 text-purple-700 border-purple-200" },
        ].map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`flex items-center gap-2.5 rounded-xl border p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${item.badge}`}
          >
            <i className={`fa-solid ${item.icon} text-base shrink-0`} aria-hidden="true"></i>
            <span className="min-w-0">
              <span className="block truncate text-xs sm:text-sm font-black">{item.label}</span>
              <span className="block truncate text-[10px] sm:text-xs font-semibold opacity-80">{item.sub}</span>
            </span>
          </Link>
        ))}
      </section>

      <section aria-labelledby="typing-tools-heading">
        <div className="mb-3 sm:mb-4">
          <h2 id="typing-tools-heading" className="text-xl font-black text-slate-900 sm:text-2xl">Explore typing features</h2>
          <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">All current practice tools are collected here for quick access.</p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-4 lg:gap-4">
          {features.map((feature) => (
            <Link key={feature.href} href={feature.href} className="group flex h-full items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg active:translate-y-0 active:scale-[0.99] sm:p-5">
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-base transition-all duration-200 group-hover:scale-105 group-hover:text-white sm:h-12 sm:w-12 sm:text-lg ${colorClasses[feature.color]}`}>
                <i className={`fa-solid ${feature.icon}`} aria-hidden="true"></i>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-base font-extrabold text-slate-900 sm:text-lg">{feature.title}</span>
                <span className="mt-1 block text-xs leading-relaxed text-slate-600 sm:text-sm">{feature.description}</span>
                <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 sm:text-sm">Open feature <i className="fa-solid fa-arrow-right text-[11px] transition group-hover:translate-x-1" aria-hidden="true"></i></span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
