import { ArrowRight, Award, Compass, FileDown, GitCompareArrows, ListChecks, Route, Search, TrendingUp } from "lucide-react";
import Link from "../../../components/common/SmartLink";
import resultScreen from "../../../assets/images/career-path-result.webp";

/*
 * Career Path showcase card: what it is, 3 steps, what you get, and the real result (example person).
 * Used on the home page (CareerToolkit, on navy) and the Features hub (white grid). Links to /career-path.
 */

const STEPS = [
  { icon: Compass, label: "Upload your resume" },
  { icon: GitCompareArrows, label: "Compare 3–5 paths" },
  { icon: ListChecks, label: "Follow a 6-week plan" },
];

const OUTPUTS = [
  { icon: TrendingUp, label: "Skills to learn" },
  { icon: Award, label: "Certificates" },
  { icon: Search, label: "Job titles" },
  { icon: FileDown, label: "Checklist PDF" },
];

const CareerPathCard = ({ className = "" }) => (
  <Link
    to="/career-path"
    className={`group relative grid overflow-hidden rounded-3xl border border-line bg-white text-ink transition-colors hover:border-brand/40 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] ${className}`}
  >
    {/* Text */}
    <span className="relative flex flex-col p-7 sm:p-9">
      <span className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white">
          <Route size={20} />
        </span>
        <span className="rounded-full bg-marker px-2.5 py-0.5 text-[12px] font-bold text-ink">New</span>
      </span>

      <span className="mt-5 font-display text-[28px] font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[32px]">
        Career Path
      </span>
      <span className="mt-2.5 max-w-md text-[15px] leading-relaxed text-ink-soft">
        Not sure which job to aim for? Get career paths that fit your own resume, then a clear plan to reach the one
        you choose.
      </span>

      {/* 3 steps */}
      <ol className="mt-7 space-y-3">
        {STEPS.map(({ icon: Icon, label }, i) => (
          <li key={label} className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[13px] font-bold tabular-nums text-brand">
              {i + 1}
            </span>
            <Icon size={16} className="shrink-0 text-ink-soft" />
            <span className="text-[15px] font-medium text-ink">{label}</span>
          </li>
        ))}
      </ol>

      {/* What you get */}
      <span className="mt-7 flex flex-wrap gap-2">
        {OUTPUTS.map(({ icon: Icon, label }) => (
          <span key={label} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-paper px-2.5 py-1.5 text-[13px] font-medium text-ink">
            <Icon size={14} className="text-brand" />
            {label}
          </span>
        ))}
      </span>

      <span className="mt-auto inline-flex items-center gap-2 pt-8 text-[15px] font-semibold text-brand">
        See how Career Path works
        <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
      </span>
    </span>

    {/* Real result (example) */}
    <span className="relative block min-h-[320px] overflow-hidden bg-paper lg:min-h-0">
      <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgba(14,26,43,0.08)_1px,transparent_1px)] [background-size:18px_18px]" />
      <span className="absolute inset-x-6 top-8 bottom-0 overflow-hidden rounded-t-2xl border border-b-0 border-line bg-white shadow-[0_30px_70px_-30px_rgba(14,26,43,0.5)] transition-transform duration-500 group-hover:-translate-y-2 sm:inset-x-10 sm:top-10">
        <img
          src={resultScreen}
          alt="Career Path result: chosen path, AI analysis and weekly checklist (example)"
          loading="lazy"
          decoding="async"
          className="w-full object-cover object-top"
        />
      </span>
      <span className="absolute left-10 top-5 rounded-full bg-marker px-3 py-1 text-[12px] font-semibold text-ink sm:left-14 sm:top-7">Example</span>
    </span>
  </Link>
);

export default CareerPathCard;
