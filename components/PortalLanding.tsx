"use client";

import React, { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { IPortalItem, PortalDataResponse, getItemSlug } from "@/lib/typingData";
import { fetchSarkariUpdatesCached, getCachedSarkariUpdates } from "@/lib/clientCache";
import AdBanner from "@/components/AdBanner";
import JobAlertModal from "@/components/JobAlertModal";
import { useAppShell } from "@/components/AppShell";
import BrandLogo from "@/components/BrandLogo";
import InstallAppButton from "@/components/InstallAppButton";

const quickColors = [
  "from-rose-500 to-rose-700",
  "from-orange-500 to-orange-600",
  "from-purple-500 to-purple-700",
  "from-blue-500 to-blue-700",
  "from-green-600 to-green-700",
  "from-cyan-600 to-cyan-700",
  "from-red-800 to-red-950",
  "from-violet-600 to-indigo-700",
];

const TYPING_CTA_PHRASES = ["Hindi & English...", "45+ WPM Practice", "Start Typing Now!"];
const JOB_CTA_PHRASES = ["Latest Govt Jobs...", "Admit Cards & Results", "View New Updates!"];

function LiveTypingSnippet({ phrases }: { phrases: string[] }) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    const current = phrases[phraseIdx];
    const delay = charCount < current.length ? 95 : 1300;
    const timer = setTimeout(() => {
      if (charCount < current.length) {
        setCharCount((c) => c + 1);
      } else {
        setCharCount(0);
        setPhraseIdx((i) => (i + 1) % phrases.length);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [phraseIdx, charCount, phrases]);

  return (
    <span className="mt-0.5 flex items-center gap-0.5 font-mono text-[10px] font-bold text-emerald-700">
      <span>{phrases[phraseIdx].slice(0, charCount)}</span>
      <span className="inline-block h-3 w-[2px] animate-pulse bg-blue-600" aria-hidden="true"></span>
    </span>
  );
}

function MiniAnimatedKeyboard() {
  return (
    <div
      className="relative flex flex-col gap-1 rounded-lg bg-[#0f172a] p-1.5 border border-blue-400/30 shadow-inner"
      aria-hidden="true"
    >
      <span className="absolute -right-1 -top-1 flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-90"></span>
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
      </span>
      <div className="flex gap-1">
        <span className="h-1.5 w-2 rounded-[2px] bg-slate-600"></span>
        <span className="h-1.5 w-2 rounded-[2px] bg-amber-400 animate-pulse"></span>
        <span className="h-1.5 w-2 rounded-[2px] bg-slate-600"></span>
        <span className="h-1.5 w-2 rounded-[2px] bg-cyan-400 animate-pulse" style={{ animationDelay: "180ms" }}></span>
      </div>
      <div className="flex gap-1">
        <span className="h-1.5 w-2 rounded-[2px] bg-emerald-400 animate-pulse" style={{ animationDelay: "90ms" }}></span>
        <span className="h-1.5 w-2 rounded-[2px] bg-slate-600"></span>
        <span className="h-1.5 w-2 rounded-[2px] bg-amber-300 animate-pulse" style={{ animationDelay: "260ms" }}></span>
        <span className="h-1.5 w-2 rounded-[2px] bg-slate-600"></span>
      </div>
      <div className="mx-auto h-1.5 w-7 rounded-[2px] bg-blue-400/80 animate-pulse" style={{ animationDelay: "140ms" }}></div>
    </div>
  );
}

export function PortalHeader({ onSearch }: { onSearch?: (query: string) => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const { openAuthModal } = useAppShell();
  const isToolsPage = pathname.startsWith("/student-tools");
  const isTypingPage =
    pathname.startsWith("/home") ||
    pathname.startsWith("/typing") ||
    pathname.startsWith("/Typing") ||
    pathname.startsWith("/hindi-") ||
    pathname.startsWith("/exam-mode") ||
    pathname.startsWith("/exam-typing") ||
    pathname.startsWith("/word-blaster") ||
    pathname.startsWith("/tank-game") ||
    pathname.startsWith("/car-race") ||
    pathname.startsWith("/tools") ||
    pathname.startsWith("/blog");
  const [query, setQuery] = useState("");
  const [moreOpen, setMoreOpen] = useState(false);
  const [typingMenuOpen, setTypingMenuOpen] = useState(false);
  const [fontMenuOpen, setFontMenuOpen] = useState(false);
  const [tutorMenuOpen, setTutorMenuOpen] = useState(false);
  const [gameMenuOpen, setGameMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeToolParam, setActiveToolParam] = useState<string | null>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    setActiveToolParam(params.get("tool"));
  }, [pathname]);
  const typingMenuRef = useRef<HTMLDivElement>(null);
  const fontMenuRef = useRef<HTMLDivElement>(null);
  const tutorMenuRef = useRef<HTMLDivElement>(null);
  const gameMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
      if (typingMenuRef.current && !typingMenuRef.current.contains(event.target as Node)) {
        setTypingMenuOpen(false);
      }
      if (fontMenuRef.current && !fontMenuRef.current.contains(event.target as Node)) {
        setFontMenuOpen(false);
      }
      if (tutorMenuRef.current && !tutorMenuRef.current.contains(event.target as Node)) {
        setTutorMenuOpen(false);
      }
      if (gameMenuRef.current && !gameMenuRef.current.contains(event.target as Node)) {
        setGameMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (onSearch) {
      onSearch(trimmed);
      document.getElementById("latest-updates")?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(trimmed ? `/?q=${encodeURIComponent(trimmed)}#latest-updates` : "/#latest-updates");
    }
  };

  const todayFormatted = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });

  const links = isTypingPage
    ? [
      { label: "Typing Home", href: "/typing", icon: "fa-keyboard", active: pathname === "/typing" },
      { label: "Exam Mode", href: "/exam-mode", icon: "fa-bullhorn", active: pathname.startsWith("/exam-mode") },
      { label: "Typing Tutor", href: "/typing-tutor?type=english", icon: "fa-graduation-cap", active: pathname.startsWith("/typing-tutor") },
      { label: "Word Blaster", href: "/word-blaster", icon: "fa-gamepad", active: pathname.startsWith("/word-blaster") },
      { label: "Blog", href: "/blog", icon: "fa-newspaper", active: pathname.startsWith("/blog") },
    ]
    : [
      { label: "Home", href: "/", icon: "fa-house", active: pathname === "/" },
      { label: "Latest Jobs", href: "/#latest-jobs", icon: "fa-briefcase" },
      { label: "Admit Cards", href: "/#admit-cards", icon: "fa-address-card" },
      { label: "Results", href: "/#results", icon: "fa-trophy" },
      { label: "Admissions", href: "/#admissions", icon: "fa-graduation-cap" },
      { label: "Syllabus", href: "/#syllabus", icon: "fa-book-open" },
      { label: "Answer Keys", href: "/#answer-keys", icon: "fa-file-lines" },
      { label: "Tools", href: "/student-tools", icon: "fa-screwdriver-wrench", active: isToolsPage },
    ];

  return (
    <header className="bg-white sticky top-0 z-40 shadow-sm">
      <div className="hidden md:block bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 text-white border-b border-blue-900/50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-blue-100">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
            </span>
            <span className="truncate">Get Latest Information — Join Us Group</span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="https://t.me/joinchat/K2xQGFV9Cob8W8dVYaBZgQ"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Join our Telegram group for latest information"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#229ED9] hover:bg-[#1b8ec4] px-2.5 py-1 text-[11px] sm:text-xs font-bold text-white shadow-sm transition"
            >
              <i className="fa-brands fa-telegram text-sm" aria-hidden="true"></i>
              <span>Telegram</span>
            </a>
            <a
              href="https://chat.whatsapp.com/LjV5mZlFvkVGXQwrs6YhKb"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Join our WhatsApp group for latest information"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] px-2.5 py-1 text-[11px] sm:text-xs font-bold text-slate-950 shadow-sm transition"
            >
              <i className="fa-brands fa-whatsapp text-sm" aria-hidden="true"></i>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 sm:px-6 lg:px-8 lg:py-2">
        <Link href={isTypingPage ? "/typing" : "/"} className="flex min-w-0 items-center gap-2.5 sm:gap-3" aria-label={isTypingPage ? "RV Typing home" : "Sarkari Selection home"}>
          <BrandLogo variant={isTypingPage ? "rv" : "ss"} size={40} />
          <span className="min-w-0">
            <span className="block truncate text-lg font-black leading-tight tracking-tight text-blue-950 sm:text-xl">
              {isTypingPage ? (
                <>RV<span className="text-blue-600">Typing</span><sup className="ml-0.5 text-[10px] text-blue-700 sm:text-xs">™</sup></>
              ) : (
                <>Sarkari<span className="text-blue-600">Selection</span><sup className="ml-0.5 text-[10px] text-blue-700 sm:text-xs">™</sup></>
              )}
            </span>
            <span className="hidden text-[11px] font-semibold text-slate-600 sm:block sm:text-xs">
              {isTypingPage ? "Hindi, English, Punjabi & Marathi Typing Exam Portal" : "Latest Government Jobs, Results & Typing Portal"}
            </span>
          </span>
        </Link>
        <Link
          href={isTypingPage ? "/" : "/typing"}
          className="inline-flex md:hidden shrink-0 items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-[11px] font-black text-blue-950 shadow-sm hover:bg-blue-100 transition"
        >
          <i className={`fa-solid ${isTypingPage ? "fa-briefcase text-blue-700" : "fa-keyboard text-emerald-600"}`} aria-hidden="true"></i>
          <span>{isTypingPage ? "Job Portal" : "RV Typing"}</span>
        </Link>
        <div className="hidden items-center gap-3 xl:gap-4 text-right md:flex shrink-0">
          <InstallAppButton />
          <Link
            href={isTypingPage ? "/" : "/typing"}
            className="group rv-interactive-btn relative inline-flex min-w-[210px] xl:min-w-[235px] items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/95 hover:bg-blue-100 px-3.5 py-2 text-xs font-extrabold text-blue-950 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              {!isTypingPage ? (
                <MiniAnimatedKeyboard />
              ) : (
                <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-950 text-amber-400 shadow-sm transition-transform duration-200 group-hover:scale-105">
                  <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-90"></span>
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
                  </span>
                  <i className="fa-solid fa-briefcase text-sm animate-pulse" aria-hidden="true"></i>
                </span>
              )}
              <span className="leading-tight text-left min-w-0">
                <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-600">
                  <span>{isTypingPage ? "Back to" : "Practice"}</span>
                  <span className="rounded bg-amber-300/85 px-1.5 py-0.2 text-[9px] font-black text-blue-950">
                    {isTypingPage ? "NEW" : "LIVE"}
                  </span>
                </span>
                <span className="block text-sm font-black text-blue-950">
                  {isTypingPage ? "Job Portal" : "RV Typing"}
                </span>
                <LiveTypingSnippet phrases={isTypingPage ? JOB_CTA_PHRASES : TYPING_CTA_PHRASES} />
              </span>
            </span>
            <i className="fa-solid fa-chevron-right text-xs text-blue-600 transition-transform duration-200 group-hover:translate-x-1 shrink-0" aria-hidden="true"></i>
          </Link>
          <span className="hidden lg:block h-7 border-l border-blue-200"></span>
          <div className="hidden lg:flex items-center gap-2 text-blue-950">
            <i className="fa-regular fa-calendar-days text-xl text-blue-700" aria-hidden="true"></i>
            <span className="text-[11px] font-bold leading-tight">Today<br /><span className="text-xs sm:text-sm">{todayFormatted}</span></span>
          </div>
          <span className="hidden xl:block h-7 border-l border-blue-200"></span>
          <span className="hidden xl:block rotate-[-3deg] text-xs font-black italic leading-tight text-blue-950 sm:text-sm">Your Success<br />Our Priority<span className="mt-0.5 block h-1 w-14 rounded-full bg-amber-500"></span></span>
        </div>
      </div>

      <nav className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-950 text-white shadow-md border-b border-blue-950/40" aria-label="Main navigation">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2 sm:px-6 lg:flex-row lg:items-center lg:gap-3 lg:px-8">
          <div className="flex items-center justify-between gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-expanded={mobileNavOpen}
              aria-label={mobileNavOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-9 items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 px-3.5 text-xs font-bold text-white transition"
            >
              <i className={`fa-solid ${mobileNavOpen ? "fa-xmark" : "fa-bars"} text-sm`} aria-hidden="true"></i>
              <span>Menu</span>
            </button>
            <div className="flex items-center gap-2">
              <InstallAppButton compact />
              <a
                href="https://t.me/joinchat/K2xQGFV9Cob8W8dVYaBZgQ"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Join our Telegram group for latest information"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#229ED9] hover:bg-[#1b8ec4] text-white shadow-sm transition"
              >
                <i className="fa-brands fa-telegram text-sm" aria-hidden="true"></i>
              </a>
              <a
                href="https://chat.whatsapp.com/LjV5mZlFvkVGXQwrs6YhKb"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Join our WhatsApp group for latest information"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 shadow-sm transition"
              >
                <i className="fa-brands fa-whatsapp text-sm" aria-hidden="true"></i>
              </a>
              {isTypingPage ? (
                <button
                  type="button"
                  onClick={() => openAuthModal("login")}
                  className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-full bg-amber-400 hover:bg-amber-300 px-3.5 text-xs font-black text-blue-950 shadow-sm transition"
                >
                  <i className="fa-solid fa-crown text-[11px]" aria-hidden="true"></i>
                  <span>Login</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setSearchOpen((open) => !open)}
                  aria-label={searchOpen ? "Close search" : "Open search"}
                  aria-expanded={searchOpen}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-500"
                >
                  <i className={`fa-solid ${searchOpen ? "fa-xmark" : "fa-magnifying-glass"}`} aria-hidden="true"></i>
                </button>
              )}
            </div>
          </div>

          {mobileNavOpen && (
            <div className="flex flex-col gap-1 rounded-xl bg-blue-950/80 p-2.5 border border-white/10 lg:hidden">
              {isTypingPage ? (
                <>
                  <Link href="/typing" onClick={() => setMobileNavOpen(false)} className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-bold ${pathname === "/typing" ? "bg-amber-400 text-blue-950 font-black" : "text-white/90 hover:bg-white/10"}`}>
                    <i className="fa-solid fa-keyboard w-4 text-center" aria-hidden="true"></i>
                    <span>Typing Home</span>
                  </Link>
                  <Link href="/exam-mode" onClick={() => setMobileNavOpen(false)} className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-bold ${pathname.startsWith("/exam-mode") ? "bg-amber-400 text-blue-950 font-black" : "text-white/90 hover:bg-white/10"}`}>
                    <i className="fa-solid fa-bullhorn w-4 text-center" aria-hidden="true"></i>
                    <span>Exam Typing</span>
                  </Link>
                  <div className="rounded-lg bg-white/5 p-1.5 space-y-1">
                    <div className="px-2 py-1 text-[10px] font-black uppercase tracking-wider text-blue-200">Typing Test</div>
                    <Link href="/Typing/English-Typing-Test" onClick={() => setMobileNavOpen(false)} className="block rounded-md px-2.5 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10">English Typing</Link>
                    <Link href="/Typing/HindiMangalTyping" onClick={() => setMobileNavOpen(false)} className="block rounded-md px-2.5 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10">Hindi (Mangal Font)</Link>
                    <Link href="/Typing/HindiKrutiDevTyping" onClick={() => setMobileNavOpen(false)} className="block rounded-md px-2.5 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10">Hindi (Kruti dev Font)</Link>
                    <Link href="/typing-test?lang=punjabi" onClick={() => setMobileNavOpen(false)} className="block rounded-md px-2.5 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10">Punjabi Typing</Link>
                    <Link href="/typing-test?lang=marathi" onClick={() => setMobileNavOpen(false)} className="block rounded-md px-2.5 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10">Marathi Typing</Link>
                  </div>
                  <div className="rounded-lg bg-white/5 p-1.5 space-y-1">
                    <div className="px-2 py-1 text-[10px] font-black uppercase tracking-wider text-blue-200">Font Converter</div>
                    <Link href="/hindi-krutidev-to-mangal-font-converter" onClick={() => setMobileNavOpen(false)} className="block rounded-md px-2.5 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10">KrutiDev → Mangal (Unicode)</Link>
                    <Link href="/hindi-mangal-to-krutidev-font-converter" onClick={() => setMobileNavOpen(false)} className="block rounded-md px-2.5 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10">Mangal (Unicode) → KrutiDev</Link>
                    <Link href="/tools?tool=converter&mode=chanakya-to-unicode" onClick={() => setMobileNavOpen(false)} className="block rounded-md px-2.5 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10">Chanakya → Unicode (Mangal)</Link>
                    <Link href="/tools?tool=converter&mode=unicode-to-chanakya" onClick={() => setMobileNavOpen(false)} className="block rounded-md px-2.5 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10">Unicode (Mangal) → Chanakya</Link>
                    <Link href="/tools?tool=converter&mode=shusha-to-unicode" onClick={() => setMobileNavOpen(false)} className="block rounded-md px-2.5 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10">Shusha → Unicode (Mangal)</Link>
                    <Link href="/tools?tool=converter&mode=unicode-to-shusha" onClick={() => setMobileNavOpen(false)} className="block rounded-md px-2.5 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10">Unicode (Mangal) → Shusha</Link>
                  </div>
                  <Link href="/tools?tool=translator" onClick={() => setMobileNavOpen(false)} className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-bold ${pathname.startsWith("/tools") ? "bg-amber-400 text-blue-950 font-black" : "text-white/90 hover:bg-white/10"}`}>
                    <i className="fa-solid fa-language w-4 text-center" aria-hidden="true"></i>
                    <span>Translator</span>
                  </Link>
                  <div className="rounded-lg bg-white/5 p-1.5 space-y-1">
                    <div className="px-2 py-1 text-[10px] font-black uppercase tracking-wider text-blue-200">Typing Tutor</div>
                    <Link href="/Typing-Tutor/English-Typing" onClick={() => setMobileNavOpen(false)} className="block rounded-md px-2.5 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10">English Typing</Link>
                    <Link href="/Typing-Tutor/HindiMangalTyping" onClick={() => setMobileNavOpen(false)} className="block rounded-md px-2.5 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10">Hindi (Mangal Font) Typing</Link>
                    <Link href="/Typing-Tutor/HindiKrutiDevTyping" onClick={() => setMobileNavOpen(false)} className="block rounded-md px-2.5 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10">Hindi (Kruti dev Font) Typing</Link>
                  </div>
                  <div className="rounded-lg bg-white/5 p-1.5 space-y-1">
                    <div className="px-2 py-1 text-[10px] font-black uppercase tracking-wider text-amber-300">Game</div>
                    <Link href="/car-race" onClick={() => setMobileNavOpen(false)} className="block rounded-md px-2.5 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10">Car Race</Link>
                    <Link href="/word-blaster" onClick={() => setMobileNavOpen(false)} className="block rounded-md px-2.5 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10">Word Blaster</Link>
                    <Link href="/tank-game" onClick={() => setMobileNavOpen(false)} className="block rounded-md px-2.5 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10">Tank Defender</Link>
                  </div>
                  <Link href="/blog" onClick={() => setMobileNavOpen(false)} className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-bold ${pathname.startsWith("/blog") ? "bg-amber-400 text-blue-950 font-black" : "text-white/90 hover:bg-white/10"}`}>
                    <i className="fa-solid fa-newspaper w-4 text-center" aria-hidden="true"></i>
                    <span>Blog</span>
                  </Link>
                </>
              ) : (
                <>
                  {links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileNavOpen(false)}
                      className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-bold ${link.active ? "bg-amber-400 text-blue-950 font-black" : "text-white/90 hover:bg-white/10"}`}
                    >
                      <i className={`fa-solid ${link.icon} w-4 text-center`} aria-hidden="true"></i>
                      <span>{link.label}</span>
                    </Link>
                  ))}
                  <Link href="/exam-calendar" onClick={() => setMobileNavOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-bold text-amber-300 hover:bg-white/10">
                    <i className="fa-regular fa-calendar-days w-4 text-center" aria-hidden="true"></i>
                    <span>Exam Calendar</span>
                  </Link>
                </>
              )}
            </div>
          )}

          <div className="hidden min-w-0 items-center gap-1.5 lg:flex lg:flex-1">
            {isTypingPage ? (
              <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5 py-0.5">
                <Link
                  href="/typing"
                  className={`group flex h-9 shrink-0 items-center gap-2 rounded-full px-3 text-xs font-bold transition-all duration-150 whitespace-nowrap ${pathname === "/typing"
                    ? "bg-amber-400 text-blue-950 font-black shadow-sm"
                    : "text-white/90 hover:text-white hover:bg-white/15"
                    }`}
                >
                  <i className="fa-solid fa-keyboard text-[12px]" aria-hidden="true"></i>
                  <span>Typing Home</span>
                </Link>
                <Link
                  href="/exam-mode"
                  className={`group flex h-9 shrink-0 items-center gap-2 rounded-full px-3 text-xs font-bold transition-all duration-150 whitespace-nowrap ${pathname.startsWith("/exam-mode")
                    ? "bg-amber-400 text-blue-950 font-black shadow-sm"
                    : "text-white/90 hover:text-white hover:bg-white/15"
                    }`}
                >
                  <i className="fa-solid fa-bullhorn text-[12px]" aria-hidden="true"></i>
                  <span>Exam Typing</span>
                </Link>
                <div ref={typingMenuRef} className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setTypingMenuOpen((value) => !value);
                      setFontMenuOpen(false);
                      setTutorMenuOpen(false);
                      setGameMenuOpen(false);
                    }}
                    aria-expanded={typingMenuOpen}
                    className={`flex h-9 items-center gap-2 rounded-full px-3 text-xs font-bold transition-all duration-150 whitespace-nowrap ${pathname.startsWith("/typing-test")
                      ? "bg-amber-400 text-blue-950 font-black shadow-sm"
                      : "text-white/90 hover:text-white hover:bg-white/15"
                      }`}
                  >
                    <i className="fa-solid fa-stopwatch text-[12px]" aria-hidden="true"></i>
                    <span>Typing Test</span>
                    <i className={`fa-solid fa-chevron-down text-[10px] transition-transform ${typingMenuOpen ? "rotate-180" : ""}`} aria-hidden="true"></i>
                  </button>
                  {typingMenuOpen && (
                    <div className="absolute left-0 top-full z-30 mt-2 w-60 rounded-xl border border-slate-200 bg-white p-1.5 text-slate-800 shadow-xl">
                      <Link href="/Typing/English-Typing-Test" onClick={() => setTypingMenuOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                        <i className="fa-solid fa-globe text-blue-600 w-4 text-center" aria-hidden="true"></i>
                        <span>English Typing</span>
                      </Link>
                      <Link href="/Typing/HindiMangalTyping" onClick={() => setTypingMenuOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                        <i className="fa-solid fa-language text-amber-600 w-4 text-center" aria-hidden="true"></i>
                        <span>Hindi (Mangal Font)</span>
                      </Link>
                      <Link href="/Typing/HindiKrutiDevTyping" onClick={() => setTypingMenuOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                        <i className="fa-solid fa-font text-orange-600 w-4 text-center" aria-hidden="true"></i>
                        <span>Hindi (Kruti dev Font)</span>
                      </Link>
                      <Link href="/typing-test?lang=punjabi" onClick={() => setTypingMenuOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                        <i className="fa-solid fa-feather text-emerald-600 w-4 text-center" aria-hidden="true"></i>
                        <span>Punjabi Typing</span>
                      </Link>
                      <Link href="/typing-test?lang=marathi" onClick={() => setTypingMenuOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                        <i className="fa-solid fa-pen-nib text-purple-600 w-4 text-center" aria-hidden="true"></i>
                        <span>Marathi Typing</span>
                      </Link>
                    </div>
                  )}
                </div>
                <div ref={fontMenuRef} className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setFontMenuOpen((value) => !value);
                      setTypingMenuOpen(false);
                      setTutorMenuOpen(false);
                      setGameMenuOpen(false);
                    }}
                    aria-expanded={fontMenuOpen}
                    className={`flex h-9 items-center gap-2 rounded-full px-3 text-xs font-bold transition-all duration-150 whitespace-nowrap ${
                      pathname.startsWith("/hindi-") || (pathname.startsWith("/tools") && activeToolParam !== "translator")
                        ? "bg-amber-400 text-blue-950 font-black shadow-sm"
                        : "text-white/90 hover:text-white hover:bg-white/15"
                    }`}
                  >
                    <span>Font Converter</span>
                    <i className={`fa-solid fa-chevron-down text-[10px] transition-transform ${fontMenuOpen ? "rotate-180" : ""}`} aria-hidden="true"></i>
                  </button>
                  {fontMenuOpen && (
                    <div className="absolute left-0 top-full z-30 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-1.5 text-slate-800 shadow-xl">
                      <Link href="/hindi-krutidev-to-mangal-font-converter" onClick={() => { setFontMenuOpen(false); setActiveToolParam("converter"); }} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                        <i className="fa-solid fa-right-left text-emerald-600 w-4 text-center" aria-hidden="true"></i>
                        <span>KrutiDev → Mangal (Unicode)</span>
                      </Link>
                      <Link href="/hindi-mangal-to-krutidev-font-converter" onClick={() => { setFontMenuOpen(false); setActiveToolParam("converter"); }} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                        <i className="fa-solid fa-right-left text-blue-600 w-4 text-center" aria-hidden="true"></i>
                        <span>Mangal (Unicode) → KrutiDev</span>
                      </Link>
                      <Link href="/tools?tool=converter&mode=chanakya-to-unicode" onClick={() => { setFontMenuOpen(false); setActiveToolParam("converter"); }} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                        <i className="fa-solid fa-right-left text-amber-600 w-4 text-center" aria-hidden="true"></i>
                        <span>Chanakya → Unicode (Mangal)</span>
                      </Link>
                      <Link href="/tools?tool=converter&mode=unicode-to-chanakya" onClick={() => { setFontMenuOpen(false); setActiveToolParam("converter"); }} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                        <i className="fa-solid fa-right-left text-orange-600 w-4 text-center" aria-hidden="true"></i>
                        <span>Unicode (Mangal) → Chanakya</span>
                      </Link>
                      <Link href="/tools?tool=converter&mode=shusha-to-unicode" onClick={() => { setFontMenuOpen(false); setActiveToolParam("converter"); }} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                        <i className="fa-solid fa-right-left text-purple-600 w-4 text-center" aria-hidden="true"></i>
                        <span>Shusha → Unicode (Mangal)</span>
                      </Link>
                      <Link href="/tools?tool=converter&mode=unicode-to-shusha" onClick={() => { setFontMenuOpen(false); setActiveToolParam("converter"); }} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                        <i className="fa-solid fa-right-left text-indigo-600 w-4 text-center" aria-hidden="true"></i>
                        <span>Unicode (Mangal) → Shusha</span>
                      </Link>
                    </div>
                  )}
                </div>
                <Link
                  href="/tools?tool=translator"
                  onClick={() => setActiveToolParam("translator")}
                  className={`group flex h-9 shrink-0 items-center gap-2 rounded-full px-3 text-xs font-bold transition-all duration-150 whitespace-nowrap ${
                    pathname.startsWith("/tools") && activeToolParam === "translator"
                      ? "bg-amber-400 text-blue-950 font-black shadow-sm"
                      : "text-white/90 hover:text-white hover:bg-white/15"
                  }`}
                >
                  <i className="fa-solid fa-language text-[12px]" aria-hidden="true"></i>
                  <span>Translator</span>
                </Link>
                <div ref={tutorMenuRef} className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setTutorMenuOpen((value) => !value);
                      setTypingMenuOpen(false);
                      setFontMenuOpen(false);
                      setGameMenuOpen(false);
                    }}
                    aria-expanded={tutorMenuOpen}
                    className={`flex h-9 items-center gap-2 rounded-full px-3 text-xs font-bold transition-all duration-150 whitespace-nowrap ${pathname.startsWith("/typing-tutor") || pathname.startsWith("/Typing-Tutor")
                      ? "bg-amber-400 text-blue-950 font-black shadow-sm"
                      : "text-white/90 hover:text-white hover:bg-white/15"
                      }`}
                  >
                    <i className="fa-solid fa-graduation-cap text-[12px]" aria-hidden="true"></i>
                    <span>Typing Tutor</span>
                    <i className={`fa-solid fa-caret-down text-[11px] transition-transform ${tutorMenuOpen ? "rotate-180" : ""}`} aria-hidden="true"></i>
                  </button>
                  {tutorMenuOpen && (
                    <div className="absolute left-0 top-full z-30 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-1.5 text-slate-800 shadow-xl">
                      <Link href="/Typing-Tutor/English-Typing" onClick={() => setTutorMenuOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                        <i className="fa-solid fa-keyboard text-blue-600 w-4 text-center" aria-hidden="true"></i>
                        <span>English Typing</span>
                      </Link>
                      <Link href="/Typing-Tutor/HindiMangalTyping" onClick={() => setTutorMenuOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                        <i className="fa-solid fa-language text-amber-600 w-4 text-center" aria-hidden="true"></i>
                        <span>Hindi (Mangal Font) Typing</span>
                      </Link>
                      <Link href="/Typing-Tutor/HindiKrutiDevTyping" onClick={() => setTutorMenuOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                        <i className="fa-solid fa-font text-emerald-600 w-4 text-center" aria-hidden="true"></i>
                        <span>Hindi (Kruti dev Font) Typing</span>
                      </Link>
                    </div>
                  )}
                </div>
                <div ref={gameMenuRef} className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setGameMenuOpen((value) => !value);
                      setTypingMenuOpen(false);
                      setFontMenuOpen(false);
                      setTutorMenuOpen(false);
                    }}
                    aria-expanded={gameMenuOpen}
                    className={`flex h-9 items-center gap-2 rounded-full px-3 text-xs font-bold transition-all duration-150 whitespace-nowrap ${
                      pathname.startsWith("/word-blaster") || pathname.startsWith("/car-race") || pathname.startsWith("/tank-game")
                        ? "bg-amber-400 text-blue-950 font-black shadow-sm"
                        : "text-white/90 hover:text-white hover:bg-white/15"
                    }`}
                  >
                    <i className="fa-solid fa-gamepad text-[12px]" aria-hidden="true"></i>
                    <span>Game</span>
                    <i className={`fa-solid fa-chevron-down text-[10px] transition-transform ${gameMenuOpen ? "rotate-180" : ""}`} aria-hidden="true"></i>
                  </button>
                  {gameMenuOpen && (
                    <div className="absolute left-0 top-full z-30 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-1.5 text-slate-800 shadow-xl">
                      <Link href="/car-race" onClick={() => setGameMenuOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                        <i className="fa-solid fa-car-side text-blue-600 w-4 text-center" aria-hidden="true"></i>
                        <span>Car Race</span>
                      </Link>
                      <Link href="/word-blaster" onClick={() => setGameMenuOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                        <i className="fa-solid fa-bolt text-amber-600 w-4 text-center" aria-hidden="true"></i>
                        <span>Word Blaster</span>
                      </Link>
                      <Link href="/tank-game" onClick={() => setGameMenuOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:bg-blue-50 hover:text-blue-800">
                        <i className="fa-solid fa-shield-halved text-emerald-600 w-4 text-center" aria-hidden="true"></i>
                        <span>Tank Defender</span>
                      </Link>
                    </div>
                  )}
                </div>
                <Link
                  href="/blog"
                  className={`group flex h-9 shrink-0 items-center gap-2 rounded-full px-3 text-xs font-bold transition-all duration-150 whitespace-nowrap ${pathname.startsWith("/blog")
                    ? "bg-amber-400 text-blue-950 font-black shadow-sm"
                    : "text-white/90 hover:text-white hover:bg-white/15"
                    }`}
                >
                  <i className="fa-solid fa-newspaper text-[12px]" aria-hidden="true"></i>
                  <span>Blog</span>
                </Link>
              </div>
            ) : (
              <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-0.5">
                {links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`group flex h-9 shrink-0 items-center gap-2 rounded-full px-3 text-xs font-bold transition-all duration-150 whitespace-nowrap ${link.active
                      ? "bg-amber-400 text-blue-950 font-black shadow-sm"
                      : "text-white/90 hover:text-white hover:bg-white/15"
                      }`}
                  >
                    <i className={`fa-solid ${link.icon} text-[12px]`} aria-hidden="true"></i>
                    <span>{link.label}</span>
                  </Link>
                ))}
              </div>
            )}
            {!isTypingPage && (
              <div ref={moreRef} className="relative shrink-0">
                <button type="button" onClick={() => setMoreOpen((value) => !value)} aria-expanded={moreOpen} className="flex h-8 items-center gap-1.5 rounded-full px-2 text-xs font-bold text-white hover:bg-white/15 whitespace-nowrap lg:text-[11.5px] xl:px-3 xl:text-xs">
                  More <i className={`fa-solid fa-chevron-down text-[10px] transition-transform ${moreOpen ? "rotate-180" : ""}`} aria-hidden="true"></i>
                </button>
                {moreOpen && <div className="absolute right-0 top-full z-30 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-1.5 text-slate-800 shadow-xl">
                  <Link href="/exam-calendar" onClick={() => setMoreOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-bold text-blue-800 hover:bg-blue-50">Exam Calendar</Link>
                  <Link href="/exam-mode" onClick={() => setMoreOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold hover:bg-blue-50">All Updates</Link>
                  <Link href="/#important" onClick={() => setMoreOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold hover:bg-blue-50">Important</Link>
                  <Link href="/#outsourcing" onClick={() => setMoreOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold hover:bg-blue-50">Outsourcing / Offline Jobs</Link>
                  <Link href="/#certificate" onClick={() => setMoreOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold hover:bg-blue-50">Certificates</Link>
                  <Link href="/student-tools" onClick={() => setMoreOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold hover:bg-blue-50">Student Utility Tools</Link>
                  <Link href="/tools" onClick={() => setMoreOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold hover:bg-blue-50">Typing Tools</Link>
                </div>}
              </div>
            )}
            {!isTypingPage && (
              <button type="button" onClick={() => setSearchOpen((open) => !open)} aria-label={searchOpen ? "Close search" : "Open search"} aria-expanded={searchOpen} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-500 lg:hidden"><i className={`fa-solid ${searchOpen ? "fa-xmark" : "fa-magnifying-glass"}`} aria-hidden="true"></i></button>
            )}
          </div>
          {isTypingPage ? (
            <button
              type="button"
              onClick={() => openAuthModal("login")}
              className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-full bg-amber-400 hover:bg-amber-300 px-4 text-xs font-black text-blue-950 shadow-sm transition"
            >
              <i className="fa-solid fa-crown text-[11px]" aria-hidden="true"></i>
              <span>Login</span>
            </button>
          ) : (
            <form onSubmit={submit} role="search" className={`${searchOpen ? "flex" : "hidden"} min-w-0 shrink-0 overflow-hidden rounded-full bg-white shadow-sm lg:flex lg:w-40 xl:w-52`}>
              <label htmlFor="portal-search" className="sr-only">Search jobs and updates</label>
              <input id="portal-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search jobs, results, admit cards..." className="min-w-0 flex-1 bg-transparent px-3.5 py-1.5 text-xs text-slate-800 outline-none placeholder:text-slate-500" />
              <button type="submit" aria-label="Search updates" className="flex w-9 shrink-0 items-center justify-center bg-blue-600 text-white hover:bg-blue-500"><i className="fa-solid fa-magnifying-glass text-xs" aria-hidden="true"></i></button>
            </form>
          )}
        </div>
      </nav>
    </header>
  );
}

function UpdateList({ title, icon, color, items, id, query, loading }: {
  title: string; icon: string; color: string; items: IPortalItem[]; id: string; query: string; loading: boolean;
}) {
  const colorClasses: Record<string, { border: string; header: string; dot: string }> = {
    blue: { border: "border-blue-200", header: "bg-blue-600", dot: "bg-blue-600" },
    orange: { border: "border-orange-200", header: "bg-orange-500", dot: "bg-orange-500" },
    green: { border: "border-green-200", header: "bg-green-600", dot: "bg-green-600" },
    purple: { border: "border-purple-200", header: "bg-purple-600", dot: "bg-purple-600" },
    indigo: { border: "border-indigo-200", header: "bg-indigo-600", dot: "bg-indigo-600" },
    cyan: { border: "border-cyan-200", header: "bg-cyan-600", dot: "bg-cyan-600" },
    amber: { border: "border-amber-200", header: "bg-amber-500", dot: "bg-amber-600" },
    teal: { border: "border-teal-200", header: "bg-teal-600", dot: "bg-teal-600" },
    red: { border: "border-red-200", header: "bg-red-700", dot: "bg-red-700" },
  };
  const palette = colorClasses[color] || colorClasses.blue;
  const visibleItems = useMemo(() => {
    const filtered = query ? items.filter((item) => item.title.toLowerCase().includes(query.toLowerCase())) : items;
    return filtered.slice(0, 15);
  }, [items, query]);
  return (
    <section id={id} className={`flex min-w-0 scroll-mt-32 flex-col overflow-hidden rounded-2xl border ${palette.border} bg-white shadow-md`}>
      <div className={`flex items-center justify-between gap-2 ${palette.header} px-4 py-3 text-white sm:px-5`}>
        <h3 className="flex min-w-0 items-center gap-2.5 truncate text-base font-black sm:text-lg"><i className={`fa-solid ${icon}`} aria-hidden="true"></i>{title}</h3>
        <Link href="/exam-mode" className="shrink-0 rounded-full bg-white px-3 py-1.5 text-[11px] font-extrabold text-slate-800 hover:bg-slate-100">View All <span aria-hidden="true">→</span></Link>
      </div>
      <ul className="min-h-56 flex-1 space-y-2.5 p-4 sm:p-5">
        {loading ? <li className="text-[15px] text-slate-500">Loading updates…</li> : visibleItems.length ? visibleItems.map((item) => (
          <li key={`${id}-${getItemSlug(item)}`} className="flex items-start gap-2.5 text-[15px] leading-snug">
            <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${palette.dot}`}></span>
            <Link
              href={`/post/${getItemSlug(item)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-blue-900 underline decoration-blue-800/80 underline-offset-2 hover:text-blue-600"
            >
              {item.title}
            </Link>
          </li>
        )) : <li className="text-[15px] text-slate-500">{query ? "No updates match your search." : "No updates available right now."}</li>}
      </ul>
    </section>
  );
}

export default function PortalLanding() {
  const [data, setData] = useState<PortalDataResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [alertModalOpen, setAlertModalOpen] = useState(false);

  useEffect(() => {
    let active = true;
    const cached = getCachedSarkariUpdates();
    if (cached) {
      setData(cached);
      setLoading(false);
    }

    fetchSarkariUpdatesCached()
      .then(({ data: freshData, changed }) => {
        if (!active) return;
        if (!cached) {
          setData(freshData);
        } else if (changed && freshData) {
          setData(freshData);
        }
      })
      .finally(() => {
        if (active && !cached) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const categories = data?.snapshot?.categories;
  const groups = [
    { title: "Results", icon: "fa-trophy", color: "blue", items: categories?.result || [], id: "results" },
    { title: "Admit Cards", icon: "fa-address-card", color: "orange", items: categories?.admitCard || [], id: "admit-cards" },
    { title: "Latest Jobs", icon: "fa-briefcase", color: "green", items: categories?.latestJob || [], id: "latest-jobs" },
  ];
  const moreGroups = [
    { title: "Answer Keys", icon: "fa-file-circle-check", color: "purple", items: categories?.answerKey || [], id: "answer-keys" },
    { title: "Syllabus", icon: "fa-book-open", color: "indigo", items: categories?.syllabus || [], id: "syllabus" },
    { title: "Admission", icon: "fa-graduation-cap", color: "cyan", items: categories?.admission || [], id: "admissions" },
  ];
  const additionalGroups = [
    { title: "Important", icon: "fa-circle-info", color: "amber", items: categories?.important || [], id: "important" },
    { title: "Outsourcing / Offline Jobs", icon: "fa-building", color: "teal", items: categories?.outsourcing || [], id: "outsourcing" },
    { title: "Certificate", icon: "fa-certificate", color: "red", items: categories?.certificate || [], id: "certificate" },
  ];
  const baseHot = data?.snapshot?.hotUpdates || [];
  const fallbackPool = [
    ...(categories?.latestJob || []),
    ...(categories?.admitCard || []),
    ...(categories?.result || []),
  ];
  const seenSlugs = new Set<string>();
  const hotUpdates = [...baseHot, ...fallbackPool].filter((item) => {
    const slug = getItemSlug(item);
    if (seenSlugs.has(slug)) return false;
    seenSlugs.add(slug);
    return true;
  });
  const quickLinks = query ? hotUpdates.filter((item) => item.title.toLowerCase().includes(query.toLowerCase())) : hotUpdates;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PortalHeader onSearch={setQuery} />
      <main>
        <section className="relative overflow-hidden bg-gradient-to-r from-sky-50 via-white to-blue-50 border-b border-blue-100/70">
          <div className="pointer-events-none absolute -right-20 top-2 h-64 w-[56%] rounded-[50%] bg-blue-100/60 blur-2xl" aria-hidden="true"></div>
          <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 py-4 sm:px-6 sm:py-5 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8 lg:px-8 lg:py-5">
            <div className="max-w-3xl">
              <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-900">Welcome to</span>
              <h1 className="mt-1.5 text-[1.85rem] font-black leading-[1.05] tracking-tight text-blue-950 sm:text-4xl lg:text-[2.75rem] xl:text-5xl">Sarkari<span className="text-blue-600">Selection</span><sup className="ml-1 align-top text-sm text-blue-700 sm:text-base">™</sup></h1>
              <p className="mt-2 max-w-xl text-sm font-medium leading-snug text-blue-950 sm:text-base">Get the latest Sarkari Result, Government Jobs, Admit Card, Exam Results, Syllabus, Answer Key and more — all in one place.</p>
              <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs font-bold text-blue-950 sm:text-[13px]">
                {["100% Genuine Info", "Fast Updates", "Easy Access", "Trusted by Millions"].map((value) => <span key={value} className="inline-flex items-center gap-1.5"><i className="fa-solid fa-circle-check text-emerald-600" aria-hidden="true"></i>{value}</span>)}
              </div>
              <div className="mt-3.5 grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:gap-2">
                <Link
                  href="/typing-test"
                  className="col-span-3 sm:col-span-1 group rv-interactive-btn inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 via-green-600 to-amber-500 px-5 py-2 text-xs sm:text-sm font-black text-white shadow-md transition sm:w-auto"
                >
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-200 opacity-90"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-300"></span>
                  </span>
                  <i className="fa-solid fa-keyboard text-sm transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6" aria-hidden="true"></i>
                  <span>Explore Typing Practice</span>
                  <i className="fa-solid fa-arrow-right text-[11px] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true"></i>
                </Link>
                <Link
                  href="/exam-mode"
                  title="Browse all government updates"
                  className="inline-flex min-h-9 sm:min-h-10 items-center justify-center gap-1 rounded-full border border-blue-200 bg-white px-2 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold text-blue-800 shadow-sm hover:bg-blue-50 transition whitespace-nowrap"
                >
                  <i className="fa-solid fa-layer-group text-blue-600" aria-hidden="true"></i>
                  <span>All Updates</span>
                </Link>
                <Link
                  href="/exam-calendar"
                  title="Exam Calendar"
                  className="inline-flex min-h-9 sm:min-h-10 items-center justify-center gap-1 rounded-full bg-blue-800 px-2 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-extrabold text-white shadow-sm hover:bg-blue-900 transition whitespace-nowrap"
                >
                  <i className="fa-regular fa-calendar-days" aria-hidden="true"></i>
                  <span>Exam Calendar</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setAlertModalOpen(true)}
                  title="Get Job Alerts (Free / ₹100/yr)"
                  className="inline-flex min-h-9 sm:min-h-10 items-center justify-center gap-1 rounded-full bg-amber-400 px-2 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-black text-blue-950 shadow-sm hover:bg-amber-300 transition whitespace-nowrap"
                >
                  <i className="fa-solid fa-bell" aria-hidden="true"></i>
                  <span>Job Alerts</span>
                </button>
              </div>
            </div>

            <div className="relative mx-auto hidden h-[205px] w-full max-w-[540px] items-center justify-center lg:flex xl:h-[225px]">
              <div className="absolute h-[88%] w-[94%] rounded-[50%] bg-sky-100/80"></div>
              <div className="absolute bottom-4 left-4 flex h-24 w-14 items-end justify-center">
                <div className="absolute bottom-0 h-8 w-10 rounded-b-2xl rounded-t-md bg-white shadow-md"></div>
                <svg className="absolute bottom-6 h-24 w-16" viewBox="0 0 100 130" fill="none"><path d="M50 110C48 78 43 48 25 15M49 93C33 82 18 82 8 72M48 77C63 67 72 53 75 37M45 60C31 51 28 39 29 25M50 100C66 91 82 86 92 72" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" /><path d="M24 13C12 15 8 7 7 1c12 0 20 4 22 16M9 72C2 61 7 52 11 48c8 9 10 16 5 25M76 37c-1-13 9-18 16-19 0 13-4 21-16 24M29 25C18 18 21 8 25 2c10 8 14 15 9 27M92 72c8-10 5-19 1-23-10 8-14 15-9 27" fill="#4ade80" /></svg>
              </div>
              <div className="relative z-10 w-[320px] -translate-x-4 rounded-t-2xl border-[8px] border-blue-950 bg-white p-3 shadow-2xl xl:w-[360px]">
                <div className="flex h-[122px] flex-col items-center justify-center rounded bg-gradient-to-br from-white to-blue-50 text-center xl:h-[138px]">
                  <BrandLogo variant="ss" size={38} className="mb-1" />
                  <strong className="text-xl font-black tracking-tight text-blue-950 lg:text-2xl">Sarkari<span className="text-blue-600">Selection</span></strong><span className="mt-1.5 h-1 w-20 rounded-full bg-amber-500"></span>
                </div>
              </div>
              <div className="absolute right-2 top-1/2 z-20 flex w-40 -translate-y-1/2 flex-col gap-1.5 xl:w-44">
                {[
                  { label: "JOBS", href: "/#latest-jobs", color: "bg-blue-600 hover:bg-blue-700", icon: "fa-briefcase", delay: "0ms" },
                  { label: "EXAM", href: "/exam-mode", color: "bg-orange-500 hover:bg-orange-600", icon: "fa-clipboard-list", delay: "300ms" },
                  { label: "RESULT", href: "/#results", color: "bg-green-600 hover:bg-green-700", icon: "fa-trophy", delay: "600ms" },
                  { label: "SYLLABUS", href: "/#syllabus", color: "bg-purple-600 hover:bg-purple-700", icon: "fa-book-open", delay: "900ms" },
                ].map((book) => (
                  <Link
                    key={book.label}
                    href={book.href}
                    style={{ animationDelay: book.delay }}
                    className={`${book.color} group flex h-8 items-center justify-between rounded-r-xl px-3 text-xs font-black text-white shadow-md transition-all duration-200 hover:translate-x-1.5 hover:shadow-lg animate-pulse xl:h-9 xl:px-3.5 xl:text-sm`}
                  >
                    <span className="flex items-center gap-2.5">
                      <i className={`fa-solid ${book.icon} transition-transform duration-200 group-hover:scale-110`} aria-hidden="true"></i>
                      <span>{book.label}</span>
                    </span>
                    <i className="fa-solid fa-chevron-right text-[10px] opacity-75 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true"></i>
                  </Link>
                ))}
              </div>
              <div className="absolute bottom-2.5 left-[18%] h-3.5 w-[56%] rounded-b-full bg-gradient-to-b from-slate-300 to-slate-500 shadow-md"></div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pt-3.5 pb-4 sm:px-6 sm:pt-4 sm:pb-5 lg:px-8" aria-labelledby="quick-links-title">
          <div className="mb-3 flex items-center justify-center gap-3 text-center"><span className="hidden h-0.5 w-20 bg-blue-500 sm:block"></span><div><h2 id="quick-links-title" className="text-xl font-black leading-tight tracking-tight text-blue-950 sm:text-2xl">Quick Links</h2><p className="mt-0.5 text-xs font-medium leading-tight text-slate-600 sm:text-sm">Find what you are looking for</p></div><span className="hidden h-0.5 w-20 bg-blue-500 sm:block"></span></div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {loading ? Array.from({ length: 16 }).map((_, index) => <div key={index} className="h-[54px] animate-pulse rounded-xl bg-slate-100"></div>) : quickLinks.slice(0, 16).map((item, index) => <Link key={`quick-${getItemSlug(item)}`} href={`/post/${getItemSlug(item)}`} target="_blank" rel="noopener noreferrer" className={`flex min-h-[54px] items-center gap-2.5 rounded-xl bg-gradient-to-r ${quickColors[index % quickColors.length]} px-3.5 py-2.5 text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg`}>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/95 text-base text-blue-700"><i className="fa-solid fa-file-lines" aria-hidden="true"></i></span><span className="line-clamp-2 min-w-0 flex-1 text-xs font-extrabold leading-snug sm:text-[13px]">{item.title}</span><i className="fa-solid fa-arrow-right shrink-0 text-xs" aria-hidden="true"></i>
            </Link>)}
          </div>
          {!loading && quickLinks.length === 0 && <p className="mt-2 rounded-xl bg-slate-50 p-3 text-center text-sm text-slate-600">No quick links match your search.</p>}
        </section>

        <section id="latest-updates" className="mx-auto max-w-7xl scroll-mt-28 px-4 pt-2 pb-10 sm:px-6 sm:pb-12 lg:px-8" aria-labelledby="latest-updates-title">
          <div className="mb-5 flex items-center justify-center gap-4"><span className="hidden h-0.5 flex-1 bg-blue-200 sm:block"></span><h2 id="latest-updates-title" className="rounded-full bg-gradient-to-r from-blue-700 to-blue-900 px-6 py-2 text-center text-lg font-black text-white shadow-lg sm:px-7 sm:text-xl"><i className="fa-solid fa-chart-column mr-2" aria-hidden="true"></i>Latest Updates</h2><span className="hidden h-0.5 flex-1 bg-blue-200 sm:block"></span></div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {groups.map((group) => <UpdateList key={group.id} {...group} query={query} loading={loading} />)}
          </div>
          <AdBanner label="Sponsored" className="mt-6" />
        </section>

        <section className="mx-auto max-w-7xl scroll-mt-32 px-4 pb-10 sm:px-6 sm:pb-12 lg:px-8" aria-labelledby="more-updates-title">
          <div className="mb-6 flex items-center justify-center gap-4"><span className="hidden h-0.5 flex-1 bg-blue-200 sm:block"></span><h2 id="more-updates-title" className="rounded-full bg-gradient-to-r from-blue-700 to-blue-900 px-6 py-2 text-center text-lg font-black text-white shadow-lg sm:px-7 sm:text-2xl"><i className="fa-solid fa-layer-group mr-2" aria-hidden="true"></i>More Updates</h2><span className="hidden h-0.5 flex-1 bg-blue-200 sm:block"></span></div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {moreGroups.map((group) => <UpdateList key={group.id} {...group} query={query} loading={loading} />)}
          </div>
        </section>

        <section className="mx-auto max-w-7xl scroll-mt-32 px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8" aria-labelledby="additional-updates-title">
          <div className="mb-6 flex items-center justify-center gap-4"><span className="hidden h-0.5 flex-1 bg-blue-200 sm:block"></span><h2 id="additional-updates-title" className="rounded-full bg-gradient-to-r from-blue-700 to-blue-900 px-6 py-2 text-center text-lg font-black text-white shadow-lg sm:px-7 sm:text-2xl"><i className="fa-solid fa-layer-group mr-2" aria-hidden="true"></i>More Government Updates</h2><span className="hidden h-0.5 flex-1 bg-blue-200 sm:block"></span></div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {additionalGroups.map((group) => <UpdateList key={group.id} {...group} query={query} loading={loading} />)}
          </div>
        </section>
      </main>
      <JobAlertModal open={alertModalOpen} onClose={() => setAlertModalOpen(false)} />
    </div>
  );
}
