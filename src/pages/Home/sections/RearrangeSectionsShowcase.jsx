import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Columns2,
  Crown,
  GripVertical,
  LayoutTemplate,
  Maximize2,
  MoveVertical,
  Sparkles,
  X,
} from "lucide-react";

import rearrangePreview from "../../../assets/images/resume-builder-re-arrange-screen.png";

const benefits = [
  {
    number: "01",
    icon: MoveVertical,
    title: "Rearrange with ease",
    description:
      "Drag experience, education, skills, and projects into the perfect order. Put your most relevant achievements where recruiters notice them first.",
  },
  {
    number: "02",
    icon: Columns2,
    title: "Take control of columns",
    description:
      "Move supported sections between your sidebar and main content area to create a balanced, easy-to-read resume.",
  },
  {
    number: "03",
    icon: LayoutTemplate,
    title: "Create your own layout",
    description:
      "Customize the structure around your career goals, highlight your strongest qualifications, and make every section count.",
  },
];

/* Full-size screenshot viewer */
function Lightbox({ onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ResumePilot editor preview"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-full max-w-6xl overflow-auto rounded-2xl bg-white p-2 shadow-2xl sm:p-3"
      >
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label="Close preview"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/80 text-white transition hover:bg-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <X size={18} />
        </button>
        <img
          src={rearrangePreview}
          alt="ResumePilot editor showing resume section rearrangement"
          className="block h-auto max-w-full rounded-xl"
        />
      </div>
    </div>
  );
}

export default function RearrangeSectionsFeature() {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <section
      aria-labelledby="rearrange-heading"
      className="relative isolate overflow-hidden bg-gradient-to-br from-white via-[#F5F9FF] to-[#EFF6FF] py-16 sm:py-20 lg:py-24"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle,rgba(37,99,235,0.08)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_55%_at_70%_45%,black,transparent)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-200/25 blur-[100px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-cyan-200/25 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Main showcase */}
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* ---------------- Left content ---------------- */}
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white py-1 pl-1 pr-3.5 text-[11px] font-bold uppercase tracking-wider text-blue-700 shadow-sm shadow-blue-100/60">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
                <Sparkles size={12} />
              </span>
              Complete creative control
            </div>

            <h2
              id="rearrange-heading"
              className="mt-6 text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-4xl lg:text-[46px]"
            >
              Put every section
              <span className="block bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text pb-1 text-transparent">
                exactly where it belongs.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8">
              Your experience is unique. Your resume should be too. Rearrange
              sections and organize your content so your best qualifications
              come first.
            </p>

            {/* Benefits — numbered steps joined by a guide line */}
            <ol className="relative mt-9 space-y-3">
              <span
                aria-hidden="true"
                className="absolute bottom-10 left-[37px] top-10 w-px bg-gradient-to-b from-blue-200 via-cyan-200 to-transparent"
              />

              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <li
                    key={benefit.number}
                    className="group relative flex gap-4 rounded-2xl border border-slate-200/80 bg-white/85 p-4 backdrop-blur-sm transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-[0_12px_32px_rgba(37,99,235,0.08)]"
                  >
                    {/* Icon */}
                    <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 text-blue-600 transition-all duration-300 group-hover:scale-105 group-hover:border-blue-200 group-hover:from-blue-100 group-hover:to-cyan-100">
                      <Icon size={19} strokeWidth={1.8} />
                    </div>

                    {/* Content */}
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex items-center gap-2">
                        <span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[10px] font-bold tracking-widest text-blue-600">
                          {benefit.number}
                        </span>
                        <h3 className="text-[15px] font-bold text-slate-900 transition-colors group-hover:text-blue-700">
                          {benefit.title}
                        </h3>
                      </div>

                      <p className="text-[13px] leading-6 text-slate-600 sm:text-sm">
                        {benefit.description}
                      </p>
                    </div>

                    {/* Drag handle — echoes the feature itself */}
                    <div
                      aria-hidden="true"
                      className="hidden shrink-0 items-center text-slate-300 transition-colors group-hover:text-blue-400 sm:flex"
                    >
                      <GripVertical size={18} />
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* CTA */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                to="/pricing"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-600 hover:shadow-xl hover:shadow-blue-600/30 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 active:translate-y-0"
              >
                <Crown size={16} />
                Explore Premium
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <span className="inline-flex items-center gap-2 text-sm text-slate-600">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Check size={12} strokeWidth={3} />
                </span>
                More control over your resume
              </span>
            </div>
          </div>

          {/* ---------------- Right product preview ---------------- */}
          <div className="relative mx-auto w-full max-w-[650px]">
            {/* Soft background glow */}
            <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 h-56 w-56 rounded-full bg-blue-300/30 blur-[80px]" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-8 -left-8 h-56 w-56 rounded-full bg-cyan-300/25 blur-[80px]" />

            {/* Screenshot frame */}
            <div className="relative overflow-hidden rounded-2xl border border-blue-100/80 bg-white shadow-[0_30px_80px_-20px_rgba(37,99,235,0.28)] sm:rounded-3xl">
              {/* Browser-style top bar */}
              <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50/80 px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                </div>

                <span className="flex flex-1 items-center justify-center rounded-md bg-white px-3 py-1 text-[11px] font-semibold tracking-wide text-slate-400 ring-1 ring-slate-200/70">
                  ResumePilot Editor
                </span>

                <span className="inline-flex items-center gap-1 rounded-md border border-blue-100 bg-gradient-to-r from-blue-50 to-cyan-50 px-2 py-1 text-[10px] font-bold text-blue-700">
                  <Crown size={11} />
                  PREMIUM
                </span>
              </div>

              {/* Screenshot — natural ratio, click to enlarge */}
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                aria-label="Enlarge editor preview"
                className="group relative block w-full cursor-zoom-in bg-gradient-to-br from-slate-50 to-blue-50/60 p-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-blue-300 sm:p-3"
              >
                <img
                  src={rearrangePreview}
                  alt="ResumePilot editor showing resume section rearrangement"
                  width={1301}
                  height={855}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full rounded-xl ring-1 ring-slate-200/70 transition-transform duration-500 group-hover:scale-[1.01]"
                />

                <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-lg bg-slate-900/75 px-2.5 py-1.5 text-[11px] font-semibold text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:right-5 sm:top-5">
                  <Maximize2 size={12} />
                  Click to enlarge
                </span>
              </button>
            </div>

            {/* Floating feature note */}
            <div className="relative mx-auto mt-4 flex max-w-[90%] items-center gap-3 rounded-2xl border border-blue-100 bg-white/95 px-4 py-3 shadow-xl shadow-blue-900/10 backdrop-blur sm:absolute sm:-bottom-7 sm:-left-7 sm:mx-0 sm:mt-0 sm:max-w-[280px]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 text-blue-600">
                <MoveVertical size={18} />
              </div>

              <div>
                <p className="text-sm font-bold text-slate-900">
                  Organize your resume
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Structure your content your way
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ---------------- Bottom premium strip ---------------- */}
        <div className="relative mt-20 overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-cyan-50 px-6 py-6 shadow-sm sm:px-8 sm:py-7">
          <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-cyan-200/40 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm ring-1 ring-blue-100 sm:flex">
                <Crown size={22} />
              </span>
              <div>
                <p className="text-base font-bold text-slate-900">
                  More than a resume template.
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Get the flexibility to shape your resume around your career.
                </p>
              </div>
            </div>

            <Link
              to="/pricing"
              className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-blue-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-200"
            >
              See premium plans
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>

      {previewOpen && <Lightbox onClose={() => setPreviewOpen(false)} />}
    </section>
  );
}
