import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  FileText,
  KeyRound,
  LayoutTemplate,
  Sparkles,
  Target,
  TrendingUp,
  WandSparkles,
} from "lucide-react";

const benefits = [
  { label: "Easy to use", icon: CheckCircle2 },
  { label: "Professional templates", icon: LayoutTemplate },
  { label: "ATS-focused tools", icon: Target },
];

const suggestions = [
  { text: "Quantify your achievements", tag: "High" },
  { text: "Add missing keywords", tag: "High" },
  { text: "Tighten your summary", tag: "Tip" },
];

const skills = ["React", "TypeScript", "REST APIs", "Agile", "Figma"];

const SCORE = 94;
const RING_RADIUS = 34;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/* Animated circular ATS score */
function ScoreRing({ value }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => setProgress(value), 400);
    return () => clearTimeout(id);
  }, [value]);

  const offset = RING_CIRCUMFERENCE - (progress / 100) * RING_CIRCUMFERENCE;

  return (
    <div className="relative h-20 w-20 shrink-0">
      <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
        <defs>
          <linearGradient id="hero-score-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <circle
          cx="40"
          cy="40"
          r={RING_RADIUS}
          fill="none"
          strokeWidth="7"
          className="stroke-emerald-100"
        />
        <circle
          cx="40"
          cy="40"
          r={RING_RADIUS}
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          stroke="url(#hero-score-gradient)"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={offset}
          className="transition-[stroke-dashoffset] duration-[1600ms] ease-out motion-reduce:transition-none"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-extrabold leading-none tracking-tight text-slate-900">
          {value}
        </span>
        <span className="mt-0.5 text-[10px] font-semibold text-slate-400">
          / 100
        </span>
      </div>
    </div>
  );
}

/* Mini resume document used in the product preview */
function ResumeMock() {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5">
      {/* header */}
      <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-sm font-bold text-white">
          AJ
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-extrabold text-slate-900">
            Alex Johnson
          </p>
          <p className="truncate text-[11px] font-semibold text-blue-600">
            Frontend Developer
          </p>
        </div>
      </div>

      {/* experience */}
      <div className="mt-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
          Experience
        </p>
        <p className="mt-1.5 text-xs font-bold text-slate-800">
          Senior Developer · Acme Inc.
        </p>
        <ul className="mt-1.5 space-y-1.5">
          <li className="flex gap-1.5 text-[11px] leading-4 text-slate-600">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
            <span>
              Improved page load speed by{" "}
              <mark className="rounded bg-emerald-100 px-1 font-semibold text-emerald-700">
                40%
              </mark>
            </span>
          </li>
          <li className="flex gap-1.5 text-[11px] leading-4 text-slate-600">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
            <span>
              Led a team of 5 building{" "}
              <mark className="rounded bg-blue-100 px-1 font-semibold text-blue-700">
                React
              </mark>{" "}
              apps
            </span>
          </li>
        </ul>
      </div>

      {/* skills */}
      <div className="mt-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
          Skills
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-blue-100 bg-blue-50/70 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const Hero = () => {
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);

  useEffect(() => {
    const handleScroll = () => setShowScrollIndicator(window.scrollY < 120);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToNext = () => {
    const nextSection = document.getElementById("hero-section")?.nextElementSibling;
    if (!nextSection) return;

    const navbarHeight = document.querySelector("header")?.offsetHeight || 0;
    const top =
      nextSection.getBoundingClientRect().top + window.scrollY - navbarHeight;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <section
      id="hero-section"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#EEF5FF] via-white to-white pb-20 pt-12 sm:pb-24 sm:pt-16 lg:flex lg:min-h-[calc(100svh-72px)] lg:items-center lg:pb-28 lg:pt-16"
    >
      {/* ---------------- BACKGROUND ---------------- */}
      {/* subtle dot grid, faded toward the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle,rgba(37,99,235,0.10)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute -right-40 -top-20 -z-10 h-[520px] w-[520px] rounded-full bg-blue-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-[420px] w-[420px] rounded-full bg-cyan-100/60 blur-3xl"
      />

      <div className="container relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 xl:gap-16">
          {/* ---------------- LEFT: COPY ---------------- */}
          <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
            {/* badge */}
            <div className="hero-animate inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/90 py-1.5 pl-1.5 pr-4 text-xs font-semibold text-slate-700 shadow-sm shadow-blue-100/60 backdrop-blur sm:text-sm">
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-2.5 py-1 text-[11px] font-bold text-white">
                <Sparkles size={12} />
                AI
              </span>
              Smart, ATS-friendly resume builder
            </div>

            {/* heading */}
            <h1
              id="hero-heading"
              className="hero-animate hero-delay-1 mt-6 text-[38px] font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-[56px] xl:text-[62px]"
            >
              Build an{" "}
              <span className="relative whitespace-nowrap">
                <span className="relative z-10 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  ATS-ready
                </span>
                {/* hand-drawn underline */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1.5 left-0 h-3 w-full text-cyan-300/80"
                >
                  <path
                    d="M2 9 C 80 2, 220 2, 298 8"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>{" "}
              resume that gets you noticed.
            </h1>

            {/* description */}
            <p className="hero-animate hero-delay-2 mx-auto mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 lg:mx-0">
              Write with AI assistance, pick a modern template, and check your
              resume against real job descriptions so you apply with
              confidence.
            </p>

            {/* CTAs */}
            <div className="hero-animate hero-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                to="/resume-builder"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-4 text-[15px] font-bold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-700 hover:to-cyan-600 hover:shadow-xl hover:shadow-blue-500/30 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 active:translate-y-0"
              >
                Build My Resume Free
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/templates"
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-4 text-[15px] font-bold text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/60 hover:text-blue-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-200 active:translate-y-0"
              >
                <FileText
                  size={18}
                  className="text-slate-400 transition-colors group-hover:text-blue-600"
                />
                Browse Templates
              </Link>
            </div>

            {/* benefits */}
            <ul className="hero-animate hero-delay-4 mt-8 flex flex-wrap justify-center gap-x-5 gap-y-3 border-t border-slate-200/70 pt-6 lg:justify-start">
              {benefits.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <Icon size={14} />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>

          {/* ---------------- RIGHT: PRODUCT PREVIEW ---------------- */}
          <div
            className="hero-animate hero-delay-2 relative mx-auto w-full max-w-[560px]"
            role="img"
            aria-label="Preview of the ResumePilot editor showing a sample resume, an ATS score of 94 out of 100, and AI suggestions"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-blue-200/50 via-white/0 to-cyan-200/50 blur-2xl"
            />

            {/* app window */}
            <div className="hero-preview-float overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_30px_80px_-20px_rgba(37,99,235,0.28)] sm:rounded-3xl">
              {/* window bar */}
              <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50/80 px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                </div>
                <div className="flex flex-1 items-center justify-center gap-1.5 rounded-md bg-white px-3 py-1 text-[11px] font-medium text-slate-400 ring-1 ring-slate-200/70">
                  <FileText size={11} />
                  alex-johnson-resume
                </div>
                <span className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700 sm:inline-flex">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 motion-reduce:animate-none" />
                  Saved
                </span>
              </div>

              {/* body */}
              <div className="grid gap-4 bg-gradient-to-br from-[#F4F8FF] to-[#F3FBFD] p-4 sm:grid-cols-[1fr_190px] sm:p-5">
                <ResumeMock />

                <div className="flex flex-col gap-4">
                  {/* ATS score */}
                  <div className="rounded-xl border border-emerald-100 bg-white p-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-emerald-700">
                        <Target size={14} />
                        ATS score
                      </span>
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-600">
                        <TrendingUp size={11} />
                        +18
                      </span>
                    </div>
                    <div className="mt-3 flex items-center gap-3 sm:flex-col sm:items-start">
                      <ScoreRing value={SCORE} />
                      <p className="text-[11px] leading-4 text-slate-500">
                        <span className="font-bold text-slate-800">
                          Excellent match
                        </span>
                        <br />
                        for this job
                      </p>
                    </div>
                  </div>

                  {/* AI suggestions */}
                  <div className="hero-card-float rounded-xl border border-blue-100 bg-white p-4 shadow-sm">
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-blue-700">
                      <WandSparkles size={14} />
                      AI suggestions
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {suggestions.map(({ text, tag }) => (
                        <li key={text} className="flex items-start gap-2">
                          <CheckCircle2
                            size={14}
                            className="mt-0.5 shrink-0 text-emerald-500"
                          />
                          <span className="flex-1 text-[11px] font-medium leading-4 text-slate-700">
                            {text}
                          </span>
                          <span
                            className={`shrink-0 rounded px-1 py-0.5 text-[9px] font-bold ${
                              tag === "High"
                                ? "bg-rose-50 text-rose-600"
                                : "bg-amber-50 text-amber-600"
                            }`}
                          >
                            {tag}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* floating chip: keywords */}
            <div className="hero-card-float absolute -left-3 top-24 hidden items-center gap-2.5 rounded-2xl border border-slate-100 bg-white/95 px-3.5 py-2.5 shadow-xl shadow-slate-900/10 backdrop-blur sm:flex lg:-left-10">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <KeyRound size={16} />
              </span>
              <div>
                <p className="text-xs font-bold text-slate-900">12 keywords</p>
                <p className="text-[10px] font-medium text-slate-500">
                  matched to the job
                </p>
              </div>
            </div>

            {/* floating chip: AI rewrite */}
            <div className="hero-card-float absolute -bottom-6 right-4 hidden items-center gap-2.5 rounded-2xl border border-slate-100 bg-white/95 px-3.5 py-2.5 shadow-xl shadow-slate-900/10 backdrop-blur sm:flex lg:-right-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
                <Sparkles size={15} />
              </span>
              <div>
                <p className="text-xs font-bold text-slate-900">
                  Bullet rewritten
                </p>
                <p className="text-[10px] font-medium text-slate-500">
                  Stronger, measurable impact
                </p>
              </div>
            </div>

            <p className="mt-10 text-center text-[11px] text-slate-400">
              Sample data for illustration
            </p>
          </div>
        </div>
      </div>


      {/* FIXED SCROLL DOWN INDICATOR */}
      <button
        type="button"
        onClick={scrollToNext}
        aria-label="Scroll to next section"
        className={`group fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 flex-col items-center gap-2 transition-all duration-300 ${
          showScrollIndicator
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`} >
        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500 transition-colors duration-300 group-hover:text-blue-600">
          Scroll to explore
        </span>

        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25 transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-cyan-500/30">
          <ArrowDown
            size={20}
            strokeWidth={2.2}
            className="transition-transform duration-300 group-hover:translate-y-1"
          />
        </span>
      </button>
    </section>
  );
};

export default Hero;
