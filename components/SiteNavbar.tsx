"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import InstallAppButton from "./InstallAppButton";

interface SiteNavbarProps {
  authButtonText: string;
  onOpenAuth: (mode: "login" | "pricing") => void;
}

type DropdownKey = "test" | "tutor" | "games" | null;

const TYPING_TEST_LINKS = [
  { label: "English Test", href: "/typing-test?lang=english", icon: "fa-globe" },
  { label: "Hindi Test (30m)", href: "/typing-test?lang=hindi", icon: "fa-language" },
  { label: "Punjabi Test", href: "/typing-test?lang=punjabi", icon: "fa-feather" },
  { label: "Marathi Test", href: "/typing-test?lang=marathi", icon: "fa-pen-nib" },
  { label: "Exam Mode Simulator", href: "/exam-mode", icon: "fa-bullhorn" },
];

const TUTOR_LINKS = [
  { label: "English Typing", href: "/Typing-Tutor/English-Typing", icon: "fa-keyboard" },
  { label: "Hindi (Mangal Font) Typing", href: "/Typing-Tutor/HindiMangalTyping", icon: "fa-language" },
  { label: "Hindi (Kruti dev Font) Typing", href: "/Typing-Tutor/HindiKrutiDevTyping", icon: "fa-font" },
];

const GAMES_LINKS = [
  { label: "Tank Defender Game", href: "/tank-game", icon: "fa-crosshairs" },
  { label: "Car Race Typing", href: "/car-race", icon: "fa-flag-checkered" },
  { label: "Word Blaster Game", href: "/word-blaster", icon: "fa-gamepad" },
];

export default function SiteNavbar({ authButtonText, onOpenAuth }: SiteNavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileTutorOpen, setMobileTutorOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const navRef = useRef<HTMLElement>(null);

  const isHome = pathname === "/" || pathname === "/home" || pathname.startsWith("/post/");
  const isTypingHub = pathname === "/typing";
  const isTypingSection = !isHome;
  const isTypingTest = pathname.startsWith("/typing-test") || pathname.startsWith("/exam-mode");
  const isExamMode = pathname.startsWith("/exam-mode");
  const isTutor = pathname.startsWith("/typing-tutor");
  const isTools = pathname.startsWith("/tools");
  const isGame =
    pathname.startsWith("/word-blaster") ||
    pathname.startsWith("/tank-game") ||
    pathname.startsWith("/car-race");
  const isBlog = pathname.startsWith("/blog");

  // Close menus on route change
  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Close dropdown/drawer on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const navItemClass = (active: boolean) =>
    `h-9 px-2.5 2xl:px-3 rounded-xl text-[13px] font-semibold tracking-tight transition-all duration-150 flex items-center gap-1.5 whitespace-nowrap ${
      active
        ? "bg-amber-300 text-blue-950 font-bold shadow-sm ring-1 ring-amber-200/90"
        : "text-blue-50/95 hover:text-white hover:bg-white/12 active:scale-[0.98]"
    }`;

  const mobileItemClass = (active: boolean) =>
    `flex items-center gap-3 w-full text-left px-3.5 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold transition-all ${
      active
        ? "bg-amber-300 text-blue-950 font-bold shadow-sm ring-1 ring-amber-200/90"
        : "text-blue-50/95 bg-white/5 hover:bg-white/12 hover:text-white"
    }`;

  const blinkingCtaClass =
    "group rv-interactive-btn bg-gradient-to-r from-emerald-500 via-green-500 to-amber-500 text-white shadow-md h-9 px-3 rounded-xl text-[13px] font-black transition-all flex items-center gap-1.5 whitespace-nowrap";

  return (
    <header
      ref={navRef}
      className="bg-gradient-to-r from-[#172554] via-[#1e3a8a] to-[#1d4ed8] text-white shadow-lg border-b border-white/10 sticky top-0 z-40"
    >
      <div className="max-w-[1400px] mx-auto px-3 sm:px-5 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-3">
          {/* Left: Logo, Brand & Primary Nav */}
          <div className="flex items-center gap-3 xl:gap-4 min-w-0">
            <Link
              href={isTypingSection ? "/typing" : "/"}
              className="flex items-center gap-2.5 cursor-pointer min-w-0 group shrink-0"
            >
              <svg
                width="38"
                height="38"
                style={{ width: "38px", height: "38px", minWidth: "38px", maxWidth: "38px", flexShrink: 0 }}
                className="w-9 h-9 sm:w-[38px] sm:h-[38px] shrink-0 drop-shadow-md group-hover:scale-105 transition-transform duration-200"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="100" height="100" rx="20" fill="#1e3a8a" />
                <rect x="12" y="24" width="76" height="52" rx="10" fill="#ffffff" />
                <path
                  d="M22 40H30M38 40H46M54 40H62M70 40H78M26 52H34M42 50H58M66 52H74"
                  stroke="#1e3a8a"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <rect x="35" y="62" width="30" height="8" rx="4" fill="#f59e0b" />
                <circle cx="82" cy="20" r="12" fill="#f59e0b" />
                <text x="82" y="24" fontSize="11" fontWeight="900" fill="#1e3a8a" textAnchor="middle">
                  {isTypingSection ? "RV" : "SS"}
                </text>
              </svg>
              <div className="min-w-0 leading-tight">
                <span className="block truncate text-base sm:text-lg font-black tracking-tight text-white whitespace-nowrap uppercase">
                  {isTypingSection ? (
                    <>
                      RV <span className="text-amber-400">Typing</span>
                    </>
                  ) : (
                    <>
                      Sarkari <span className="text-amber-400">Selection</span>
                    </>
                  )}
                </span>
                <span className="hidden sm:block text-[10px] font-semibold tracking-wider text-blue-200/90 uppercase">
                  {isTypingSection ? "Typing & Exam Portal" : "Jobs & Typing Portal"}
                </span>
              </div>
            </Link>

            <span className="hidden xl:block h-7 w-px bg-white/15 shrink-0" aria-hidden="true" />

            {/* Desktop Navigation Menu */}
            <nav className="hidden xl:flex items-center gap-1 2xl:gap-1.5 shrink-0" aria-label="Primary navigation">
              {isTypingSection ? (
                <>
                  <Link href="/typing" className={navItemClass(isTypingHub)}>
                    <i className="fa-solid fa-house text-xs"></i>
                    <span>Home</span>
                  </Link>

                  <Link href="/" className={blinkingCtaClass}>
                    <i className="fa-solid fa-briefcase text-xs transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"></i>
                    <span>Jobs Portal</span>
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-200 opacity-90"></span>
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-300"></span>
                    </span>
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/" className={navItemClass(isHome)}>
                    <i className="fa-solid fa-house text-xs"></i>
                    <span>Jobs Portal</span>
                  </Link>

                  <Link
                    href="/typing"
                    className={
                      isTypingHub
                        ? navItemClass(true)
                        : blinkingCtaClass
                    }
                  >
                    <i className={`fa-solid fa-keyboard text-xs ${!isTypingHub ? "transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6" : ""}`}></i>
                    <span>RV Typing</span>
                    {!isTypingHub && (
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-200 opacity-90"></span>
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-300"></span>
                      </span>
                    )}
                  </Link>
                </>
              )}

              {/* Typing Tutor Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown("tutor")}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenDropdown((prev) => (prev === "tutor" ? null : "tutor"))}
                  aria-expanded={openDropdown === "tutor"}
                  className={navItemClass(isTutor)}
                >
                  <i className="fa-solid fa-chalkboard-user text-xs"></i>
                  <span>Typing Tutor</span>
                  <i
                    className={`fa-solid fa-caret-down text-[11px] opacity-85 transition-transform duration-150 ${
                      openDropdown === "tutor" ? "rotate-180" : ""
                    }`}
                  ></i>
                </button>
                {openDropdown === "tutor" && (
                  <div className="absolute left-0 top-full pt-2 w-64 z-50">
                    <div className="bg-white text-slate-800 rounded-2xl shadow-xl py-1.5 px-1.5 border border-slate-200/90 ring-1 ring-slate-900/5">
                      {TUTOR_LINKS.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-sm hover:bg-emerald-50 hover:text-emerald-700 font-semibold whitespace-nowrap transition"
                        >
                          <span className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                            <i className={`fa-solid ${item.icon} text-xs`}></i>
                          </span>
                          <span>{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Typing Test Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown("test")}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href="/typing-test"
                  onClick={() => setOpenDropdown(null)}
                  className={navItemClass(isTypingTest)}
                >
                  <i className="fa-solid fa-stopwatch text-xs"></i>
                  <span>Typing Test</span>
                  <i
                    className={`fa-solid fa-chevron-down text-[10px] opacity-80 transition-transform duration-150 ${
                      openDropdown === "test" ? "rotate-180" : ""
                    }`}
                  ></i>
                </Link>
                {openDropdown === "test" && (
                  <div className="absolute left-0 top-full pt-2 w-56 z-50">
                    <div className="bg-white text-slate-800 rounded-2xl shadow-xl py-1.5 px-1.5 border border-slate-200/90 ring-1 ring-slate-900/5">
                      {TYPING_TEST_LINKS.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-sm hover:bg-blue-50 hover:text-blue-700 font-semibold whitespace-nowrap transition"
                        >
                          <span className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                            <i className={`fa-solid ${item.icon} text-xs`}></i>
                          </span>
                          <span>{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Translator */}
              <Link href="/tools?tool=translator" className={navItemClass(false)}>
                <i className="fa-solid fa-language text-xs"></i>
                <span>Translator</span>
              </Link>

              {/* Converter */}
              <Link href="/tools?tool=converter" className={navItemClass(isTools)}>
                <i className="fa-solid fa-font text-xs"></i>
                <span>Converter</span>
              </Link>

              {/* Games Dropdown (Tank Game, Car Race, Word Blaster) */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown("games")}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href="/tank-game"
                  onClick={() => setOpenDropdown(null)}
                  className={navItemClass(isGame)}
                >
                  <i className="fa-solid fa-gamepad text-xs text-amber-300"></i>
                  <span>Games</span>
                  <i
                    className={`fa-solid fa-chevron-down text-[10px] opacity-80 transition-transform duration-150 ${
                      openDropdown === "games" ? "rotate-180" : ""
                    }`}
                  ></i>
                </Link>
                {openDropdown === "games" && (
                  <div className="absolute left-0 top-full pt-2 w-56 z-50">
                    <div className="bg-white text-slate-800 rounded-2xl shadow-xl py-1.5 px-1.5 border border-slate-200/90 ring-1 ring-slate-900/5">
                      {GAMES_LINKS.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-sm hover:bg-purple-50 hover:text-purple-700 font-semibold whitespace-nowrap transition"
                        >
                          <span className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                            <i className={`fa-solid ${item.icon} text-xs`}></i>
                          </span>
                          <span>{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Blog & FAQ */}
              <Link href="/blog" className={navItemClass(isBlog)}>
                <i className="fa-solid fa-circle-question text-xs"></i>
                <span>Blog &amp; FAQ</span>
              </Link>
            </nav>
          </div>

          {/* Right: Tablet Quick Switch + Auth + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <InstallAppButton />
            {isTypingSection ? (
              <Link
                href="/"
                className="hidden sm:flex xl:hidden rv-interactive-btn bg-gradient-to-r from-emerald-500 via-green-500 to-amber-500 text-white shadow-md h-9 px-3 rounded-xl text-xs font-black items-center gap-1.5 whitespace-nowrap"
              >
                <i className="fa-solid fa-briefcase text-xs"></i>
                <span>Jobs Portal</span>
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-200 opacity-90"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-300"></span>
                </span>
              </Link>
            ) : (
              <Link
                href="/typing"
                className="hidden sm:flex xl:hidden rv-interactive-btn bg-gradient-to-r from-emerald-500 via-green-500 to-amber-500 text-white shadow-md h-9 px-3 rounded-xl text-xs font-black items-center gap-1.5 whitespace-nowrap"
              >
                <i className="fa-solid fa-keyboard text-xs"></i>
                <span>RV Typing</span>
              </Link>
            )}

            <button
              onClick={() => onOpenAuth("pricing")}
              className="bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-slate-950 font-extrabold px-3 sm:px-4 h-9 sm:h-10 rounded-xl text-xs sm:text-[13px] shadow-sm hover:shadow-md transition-all flex items-center gap-1.5 whitespace-nowrap"
            >
              <i className="fa-solid fa-crown text-amber-800"></i>
              <span>{authButtonText}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="xl:hidden text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 h-10 w-10 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/15 transition"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              <i className={`fa-solid ${mobileMenuOpen ? "fa-xmark" : "fa-bars"} text-lg`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Nav Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0f1f4b] border-t border-white/10 px-4 py-4 shadow-2xl max-h-[calc(100dvh-3.5rem)] overflow-y-auto">
          <div className="max-w-3xl mx-auto space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {isTypingSection ? (
                <>
                  <Link href="/typing" onClick={() => setMobileMenuOpen(false)} className={mobileItemClass(isTypingHub)}>
                    <i className="fa-solid fa-house w-5 text-center"></i>
                    <span>Home</span>
                  </Link>

                  <Link
                    href="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 w-full text-left px-3.5 py-2.5 min-h-[44px] rounded-xl text-sm font-black transition rv-interactive-btn bg-gradient-to-r from-emerald-500 via-green-500 to-amber-500 text-white shadow-md"
                  >
                    <i className="fa-solid fa-briefcase w-5 text-center"></i>
                    <span>Jobs Portal</span>
                    <span className="relative flex h-2 w-2 ml-auto" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-200 opacity-90"></span>
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-300"></span>
                    </span>
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/" onClick={() => setMobileMenuOpen(false)} className={mobileItemClass(isHome)}>
                    <i className="fa-solid fa-house w-5 text-center"></i>
                    <span>Jobs Portal</span>
                  </Link>

                  <Link href="/typing" onClick={() => setMobileMenuOpen(false)} className={mobileItemClass(isTypingHub)}>
                    <i className="fa-solid fa-keyboard w-5 text-center"></i>
                    <span>RV Typing</span>
                  </Link>
                </>
              )}

              <Link href="/typing-test" onClick={() => setMobileMenuOpen(false)} className={mobileItemClass(isTypingTest)}>
                <i className="fa-solid fa-stopwatch w-5 text-center"></i>
                <span>Typing Test</span>
              </Link>

              <Link href="/exam-mode" onClick={() => setMobileMenuOpen(false)} className={mobileItemClass(isExamMode)}>
                <i className="fa-solid fa-bullhorn w-5 text-center text-amber-300"></i>
                <span>Exam Mode</span>
              </Link>

              <div className="sm:col-span-2 space-y-1.5">
                <button
                  type="button"
                  onClick={() => setMobileTutorOpen((prev) => !prev)}
                  aria-expanded={mobileTutorOpen}
                  className={`${mobileItemClass(isTutor)} justify-between`}
                >
                  <span className="flex items-center gap-3">
                    <i className="fa-solid fa-chalkboard-user w-5 text-center"></i>
                    <span>Typing Tutor</span>
                  </span>
                  <i
                    className={`fa-solid fa-caret-down text-xs transition-transform duration-150 ${
                      mobileTutorOpen ? "rotate-180" : ""
                    }`}
                  ></i>
                </button>
                {mobileTutorOpen && (
                  <div className="pl-4 grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                    {TUTOR_LINKS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileTutorOpen(false);
                        }}
                        className="flex items-center gap-2 text-xs font-semibold text-blue-100 hover:text-white py-2 px-3 rounded-xl bg-white/10 hover:bg-white/15 transition"
                      >
                        <i className={`fa-solid ${sub.icon} text-emerald-300 text-[11px]`}></i>
                        <span>{sub.label}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/tools?tool=translator" onClick={() => setMobileMenuOpen(false)} className={mobileItemClass(false)}>
                <i className="fa-solid fa-language w-5 text-center"></i>
                <span>Translator</span>
              </Link>

              <Link href="/tools?tool=converter" onClick={() => setMobileMenuOpen(false)} className={mobileItemClass(isTools)}>
                <i className="fa-solid fa-font w-5 text-center"></i>
                <span>Converter</span>
              </Link>

              <Link href="/tank-game" onClick={() => setMobileMenuOpen(false)} className={mobileItemClass(pathname.startsWith("/tank-game"))}>
                <i className="fa-solid fa-crosshairs w-5 text-center text-emerald-300"></i>
                <span>Tank Defender Game</span>
              </Link>

              <Link href="/car-race" onClick={() => setMobileMenuOpen(false)} className={mobileItemClass(pathname.startsWith("/car-race"))}>
                <i className="fa-solid fa-flag-checkered w-5 text-center text-amber-300"></i>
                <span>Car Race Typing</span>
              </Link>

              <Link href="/word-blaster" onClick={() => setMobileMenuOpen(false)} className={mobileItemClass(pathname.startsWith("/word-blaster"))}>
                <i className="fa-solid fa-gamepad w-5 text-center"></i>
                <span>Word Blaster</span>
              </Link>

              <Link href="/blog" onClick={() => setMobileMenuOpen(false)} className={mobileItemClass(isBlog)}>
                <i className="fa-solid fa-circle-question w-5 text-center"></i>
                <span>Blog &amp; FAQ</span>
              </Link>
            </div>

            {/* Typing Tutor Submenu */}
            <div className="pt-2 border-t border-white/10">
              <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300/80 px-1 mb-2">
                Typing Tutor
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                {TUTOR_LINKS.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 text-xs font-semibold text-blue-100 hover:text-white py-2 px-3 rounded-xl bg-white/5 hover:bg-white/12 transition"
                  >
                    <i className={`fa-solid ${sub.icon} text-emerald-300 text-[11px]`}></i>
                    <span>{sub.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Language Shortcuts */}
            <div className="pt-2 border-t border-white/10">
              <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300/80 px-1 mb-2">
                Quick Typing Tests
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {TYPING_TEST_LINKS.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 text-xs font-semibold text-blue-100 hover:text-white py-2 px-3 rounded-xl bg-white/5 hover:bg-white/12 transition"
                  >
                    <i className={`fa-solid ${sub.icon} text-amber-300 text-[11px]`}></i>
                    <span>{sub.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
