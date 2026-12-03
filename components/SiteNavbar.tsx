"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SiteNavbarProps {
  authButtonText: string;
  onOpenAuth: (mode: "login" | "pricing") => void;
}

type DropdownKey = "test" | "tutor" | "tools" | null;

export default function SiteNavbar({ authButtonText, onOpenAuth }: SiteNavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const navRef = useRef<HTMLElement>(null);

  const isHome = pathname === "/" || pathname === "/home" || pathname.startsWith("/post/");
  const isTypingHub = pathname === "/typing";
  const isTypingTest = pathname.startsWith("/typing-test");
  const isExamMode = pathname.startsWith("/exam-mode");
  const isTutor = pathname.startsWith("/typing-tutor");
  const isTools = pathname.startsWith("/tools");
  const isGame = pathname.startsWith("/word-blaster");
  const isBlog = pathname.startsWith("/blog");

  // Close menus on route change
  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navItemClass = (active: boolean) =>
    `px-2 xl:px-2.5 py-1.5 rounded-lg text-xs xl:text-[13px] font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
      active
        ? "bg-amber-300 text-blue-950 shadow-sm ring-1 ring-amber-200"
        : "text-white/90 hover:text-white hover:bg-white/10"
    }`;

  const mobileItemClass = (active: boolean) =>
    `flex items-center gap-3 w-full text-left px-3.5 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold transition ${
      active ? "bg-amber-300 text-blue-950 font-bold shadow-sm" : "text-white/90 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <header
      ref={navRef}
      className="bg-gradient-to-r from-[#1e3a8a] via-[#1d4ed8] to-[#1e40af] text-white shadow-md border-b border-blue-950/30 sticky top-0 z-40"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-[60px] gap-2 sm:gap-3">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 cursor-pointer min-w-0 group shrink-0">
            <svg
              width="36"
              height="36"
              style={{ width: "36px", height: "36px", minWidth: "36px", maxWidth: "36px", flexShrink: 0 }}
              className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 drop-shadow group-hover:scale-105 transition-transform"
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
                SS
              </text>
            </svg>
            <div className="min-w-0">
              <span className="block truncate text-sm sm:text-base xl:text-lg font-black tracking-tight text-white whitespace-nowrap uppercase">
                Sarkari <span className="text-amber-400">Selection</span>
              </span>
              <span className="hidden sm:block lg:hidden xl:block text-[10px] font-semibold tracking-wider text-blue-200 uppercase leading-none">
                Jobs &amp; Typing Portal
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 shrink-0" aria-label="Primary navigation">
            <Link href="/" className={navItemClass(isHome)}>
              <i className="fa-solid fa-house text-xs"></i>
              <span>Jobs Portal</span>
            </Link>

            <Link
              href="/typing"
              className={`group px-2.5 xl:px-3 py-1.5 rounded-lg text-xs xl:text-[13px] font-black transition-all flex items-center gap-1.5 whitespace-nowrap ${
                isTypingHub
                  ? "bg-amber-300 text-blue-950 shadow-sm ring-1 ring-amber-200"
                  : "rv-interactive-btn bg-gradient-to-r from-emerald-500 via-green-500 to-amber-500 text-white shadow-md"
              }`}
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
                  className={`fa-solid fa-chevron-down text-[10px] transition-transform duration-150 ${
                    openDropdown === "test" ? "rotate-180" : ""
                  }`}
                ></i>
              </Link>
              {openDropdown === "test" && (
                <div className="absolute left-0 top-full pt-1.5 w-48 z-50">
                  <div className="bg-white text-slate-800 rounded-xl shadow-2xl py-1.5 border border-slate-200">
                    <Link
                      href="/typing-test?lang=english"
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-blue-50 hover:text-blue-700 font-semibold whitespace-nowrap transition"
                    >
                      <i className="fa-solid fa-globe text-blue-600 w-4 text-center"></i> English Test
                    </Link>
                    <Link
                      href="/typing-test?lang=hindi"
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-blue-50 hover:text-blue-700 font-semibold whitespace-nowrap transition"
                    >
                      <i className="fa-solid fa-language text-blue-600 w-4 text-center"></i> Hindi Test
                    </Link>
                    <Link
                      href="/typing-test?lang=punjabi"
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-blue-50 hover:text-blue-700 font-semibold whitespace-nowrap transition"
                    >
                      <i className="fa-solid fa-feather text-blue-600 w-4 text-center"></i> Punjabi Test
                    </Link>
                    <Link
                      href="/typing-test?lang=marathi"
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-blue-50 hover:text-blue-700 font-semibold whitespace-nowrap transition"
                    >
                      <i className="fa-solid fa-pen-nib text-blue-600 w-4 text-center"></i> Marathi Test
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Exam Mode */}
            <Link href="/exam-mode" className={navItemClass(isExamMode)}>
              <i className="fa-solid fa-bullhorn text-xs text-amber-300"></i>
              <span>Exam Mode</span>
            </Link>

            {/* Typing Tutor Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("tutor")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/typing-tutor"
                onClick={() => setOpenDropdown(null)}
                className={navItemClass(isTutor)}
              >
                <i className="fa-solid fa-chalkboard-user text-xs"></i>
                <span>Typing Tutor</span>
                <i
                  className={`fa-solid fa-chevron-down text-[10px] transition-transform duration-150 ${
                    openDropdown === "tutor" ? "rotate-180" : ""
                  }`}
                ></i>
              </Link>
              {openDropdown === "tutor" && (
                <div className="absolute left-0 top-full pt-1.5 w-52 z-50">
                  <div className="bg-white text-slate-800 rounded-xl shadow-2xl py-1.5 border border-slate-200">
                    <Link
                      href="/typing-tutor?type=english"
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-blue-50 hover:text-blue-700 font-semibold whitespace-nowrap transition"
                    >
                      <i className="fa-solid fa-keyboard text-emerald-600 w-4 text-center"></i> English Tutor
                    </Link>
                    <Link
                      href="/typing-tutor?type=krutidev"
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-blue-50 hover:text-blue-700 font-semibold whitespace-nowrap transition"
                    >
                      <i className="fa-solid fa-font text-emerald-600 w-4 text-center"></i> KrutiDev Hindi Tutor
                    </Link>
                    <Link
                      href="/typing-tutor?type=mangal"
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-blue-50 hover:text-blue-700 font-semibold whitespace-nowrap transition"
                    >
                      <i className="fa-solid fa-language text-emerald-600 w-4 text-center"></i> Mangal Inscript Tutor
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Tools & Converters Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("tools")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/tools"
                onClick={() => setOpenDropdown(null)}
                className={navItemClass(isTools)}
              >
                <i className="fa-solid fa-screwdriver-wrench text-xs"></i>
                <span>Tools</span>
                <i
                  className={`fa-solid fa-chevron-down text-[10px] transition-transform duration-150 ${
                    openDropdown === "tools" ? "rotate-180" : ""
                  }`}
                ></i>
              </Link>
              {openDropdown === "tools" && (
                <div className="absolute left-0 top-full pt-1.5 w-56 z-50">
                  <div className="bg-white text-slate-800 rounded-xl shadow-2xl py-1.5 border border-slate-200">
                    <Link
                      href="/tools?tool=converter"
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-blue-50 hover:text-blue-700 font-semibold whitespace-nowrap transition"
                    >
                      <i className="fa-solid fa-font text-indigo-600 w-4 text-center"></i> Krutidev to Unicode
                    </Link>
                    <Link
                      href="/tools?tool=keyboard"
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-blue-50 hover:text-blue-700 font-semibold whitespace-nowrap transition"
                    >
                      <i className="fa-solid fa-keyboard text-indigo-600 w-4 text-center"></i> Virtual Keyboard
                    </Link>
                    <Link
                      href="/tools?tool=translator"
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-blue-50 hover:text-blue-700 font-semibold whitespace-nowrap transition"
                    >
                      <i className="fa-solid fa-language text-indigo-600 w-4 text-center"></i> Translator
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Word Blaster Game */}
            <Link href="/word-blaster" className={navItemClass(isGame)}>
              <i className="fa-solid fa-gamepad text-xs"></i>
              <span>Word Blaster</span>
            </Link>

            {/* Blog & FAQ */}
            <Link href="/blog" className={navItemClass(isBlog)}>
              <i className="fa-solid fa-circle-question text-xs"></i>
              <span>Blog &amp; FAQ</span>
            </Link>
          </nav>

          {/* Auth & Mobile Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => onOpenAuth("pricing")}
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-2.5 sm:px-3.5 py-1.5 sm:py-2 min-h-[36px] sm:min-h-[40px] rounded-xl text-xs sm:text-sm shadow-sm hover:shadow transition flex items-center gap-1.5 whitespace-nowrap"
            >
              <i className="fa-solid fa-crown text-amber-800"></i>
              <span>{authButtonText}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-white focus:outline-none p-2 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl hover:bg-white/10 transition"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              <i className={`fa-solid ${mobileMenuOpen ? "fa-xmark" : "fa-bars"} text-lg sm:text-xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#172554] border-t border-blue-800/80 px-4 pt-3 pb-6 space-y-1.5 shadow-xl max-h-[calc(100dvh-3.5rem)] overflow-y-auto">
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className={mobileItemClass(isHome)}>
            <i className="fa-solid fa-house w-5 text-center"></i>
            <span>Jobs Portal</span>
          </Link>

          <Link href="/typing" onClick={() => setMobileMenuOpen(false)} className={mobileItemClass(isTypingHub)}>
            <i className="fa-solid fa-keyboard w-5 text-center"></i>
            <span>RV Typing</span>
          </Link>

          <Link href="/typing-test" onClick={() => setMobileMenuOpen(false)} className={mobileItemClass(isTypingTest)}>
            <i className="fa-solid fa-stopwatch w-5 text-center"></i>
            <span>Typing Test</span>
          </Link>
          <div className="pl-9 grid grid-cols-2 gap-1.5 pb-1.5">
            {[
              { label: "English Test", href: "/typing-test?lang=english" },
              { label: "Hindi Test", href: "/typing-test?lang=hindi" },
              { label: "Punjabi Test", href: "/typing-test?lang=punjabi" },
              { label: "Marathi Test", href: "/typing-test?lang=marathi" },
            ].map((sub) => (
              <Link
                key={sub.href}
                href={sub.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-medium text-blue-200 hover:text-white py-1.5 px-2.5 rounded-lg hover:bg-white/10 transition"
              >
                {sub.label}
              </Link>
            ))}
          </div>

          <Link href="/exam-mode" onClick={() => setMobileMenuOpen(false)} className={mobileItemClass(isExamMode)}>
            <i className="fa-solid fa-bullhorn w-5 text-center text-amber-300"></i>
            <span>Exam Mode</span>
          </Link>

          <Link href="/typing-tutor" onClick={() => setMobileMenuOpen(false)} className={mobileItemClass(isTutor)}>
            <i className="fa-solid fa-chalkboard-user w-5 text-center"></i>
            <span>Typing Tutor</span>
          </Link>

          <Link href="/tools" onClick={() => setMobileMenuOpen(false)} className={mobileItemClass(isTools)}>
            <i className="fa-solid fa-screwdriver-wrench w-5 text-center"></i>
            <span>Tools &amp; Converters</span>
          </Link>

          <Link href="/word-blaster" onClick={() => setMobileMenuOpen(false)} className={mobileItemClass(isGame)}>
            <i className="fa-solid fa-gamepad w-5 text-center"></i>
            <span>Word Blaster</span>
          </Link>

          <Link href="/blog" onClick={() => setMobileMenuOpen(false)} className={mobileItemClass(isBlog)}>
            <i className="fa-solid fa-circle-question w-5 text-center"></i>
            <span>Blog &amp; FAQ</span>
          </Link>
        </div>
      )}
    </header>
  );
}
