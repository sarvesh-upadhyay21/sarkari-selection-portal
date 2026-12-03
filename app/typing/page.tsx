import Link from "next/link";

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
    <div className="space-y-8 sm:space-y-10">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 px-5 py-8 text-white shadow-xl sm:px-10 sm:py-12">
        <div className="pointer-events-none absolute -right-12 -top-10 text-[10rem] text-white/5" aria-hidden="true">
          <i className="fa-solid fa-keyboard"></i>
        </div>
        <div className="relative max-w-3xl">
          <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-100">Typing practice</span>
          <h1 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">Typing tools for every step of your preparation</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-blue-100 sm:text-lg">
            Practice, prepare for typing exams, learn a new layout, or use the tools already available on Sarkari Selection.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/typing-test" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-extrabold text-blue-950 shadow hover:bg-amber-300">
              <i className="fa-solid fa-play" aria-hidden="true"></i> Start a typing test
            </Link>
            <Link href="/" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20">
              <i className="fa-solid fa-briefcase" aria-hidden="true"></i> Sarkari Selection jobs portal
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="typing-tools-heading">
        <div className="mb-5">
          <h2 id="typing-tools-heading" className="text-2xl font-black text-slate-900 sm:text-3xl">Explore typing features</h2>
          <p className="mt-1 text-sm text-slate-600">All current practice tools are collected here for quick access.</p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Link key={feature.href} href={feature.href} className="group flex min-h-40 items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg sm:p-6">
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg transition group-hover:text-white ${colorClasses[feature.color]}`}>
                <i className={`fa-solid ${feature.icon}`} aria-hidden="true"></i>
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-extrabold text-slate-900">{feature.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-slate-600">{feature.description}</span>
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-blue-700">Open feature <i className="fa-solid fa-arrow-right text-xs transition group-hover:translate-x-1" aria-hidden="true"></i></span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
