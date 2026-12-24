import { ArrowRight, BriefcaseBusiness, Check, Clock3, Mail, Rocket, ScanSearch, Search, Sparkles, UserRoundSearch, X } from "lucide-react";
import Link from "../../../components/common/SmartLink";
import { SectionHead, SectionOpener } from "../../../components/site/ui";
import { START_URL } from "../../../config/site";
import CareerPathCard from "./CareerPathCard";

/*
 * Career tools as one story — a single application from job ad to interview:
 * Check → Tailor → Apply → Track, then the LinkedIn analyzer, Find Jobs (coming soon) and Career Path.
 * A rounded navy panel (with white around it) so it reads as its own block after the white builder
 * section; white step cards on it. Example content throughout
 * (one person, Inês Carvalho, applying to Northwind), so the steps read as one journey.
 *
 * id="career-tools" lets other pages link straight to this section.
 */

/* ---------- step visuals (a white sheet in a light well) ---------- */

const Paper = ({ children, className = "" }) => (
  <div
    aria-hidden="true"
    className={`rounded-xl border border-line bg-white p-4 text-ink shadow-[0_12px_28px_-18px_rgba(14,26,43,0.4)] ${className}`}
  >
    {children}
  </div>
);

const Chip = ({ ok, children }) => (
  <span
    className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[12px] font-semibold ${
      ok ? "bg-brand-soft text-brand-dark" : "bg-[#fff1ec] text-[#c2410c]"
    }`}
  >
    {ok ? <Check size={12} strokeWidth={3} /> : <X size={12} strokeWidth={3} />}
    {children}
  </span>
);

const CheckVisual = () => (
  <Paper>
    <div className="flex items-baseline justify-between">
      <p className="text-[12px] font-semibold text-ink-soft">Job match</p>
      <p className="font-display text-[26px] font-semibold leading-none">72%</p>
    </div>
    <div className="mt-2.5 h-1.5 rounded-full bg-paper-deep">
      <div className="h-full w-[72%] rounded-full bg-brand" />
    </div>
    <div className="mt-4 flex flex-wrap gap-1.5">
      <Chip ok>Key accounts</Chip>
      <Chip ok>Salesforce</Chip>
      <Chip>Forecasting</Chip>
      <Chip>B2B SaaS</Chip>
    </div>
  </Paper>
);

const Added = ({ children }) => <mark className="rounded bg-marker/70 px-0.5 text-ink">{children}</mark>;

const TailorVisual = () => (
  <Paper>
    <p className="flex items-center justify-between text-[12px] font-semibold text-ink-soft">
      Summary
      <span className="rounded-md bg-brand px-2 py-0.5 text-[11px] text-white">4 changes</span>
    </p>
    <p className="mt-2.5 text-[13px] leading-relaxed">
      Customer success manager with 10 years in <Added>B2B SaaS</Added>, growing a €14M book through{" "}
      <Added>accurate forecasting</Added> and long-term client plans.
    </p>
    <p className="mt-3 text-[12px] font-semibold text-brand">Job match 72% → 91%</p>
  </Paper>
);

const ApplyVisual = () => (
  <Paper className="overflow-hidden p-0">
    <div className="bg-[#2563eb] px-4 py-3">
      <p className="text-[13px] font-semibold text-white">Inês Carvalho</p>
      <p className="text-[11px] text-white/80">Customer Success Manager</p>
    </div>
    <div className="space-y-1.5 px-4 py-3.5">
      <p className="text-[12px] text-ink-soft">Dear Hiring Team at Northwind,</p>
      {["100%", "92%", "96%", "58%"].map((w, i) => (
        <div key={i} className="h-[5px] rounded-full bg-paper-deep" style={{ width: w }} />
      ))}
      <p className="pt-1 text-[12px] font-semibold text-[#2563eb]">Inês Carvalho</p>
    </div>
  </Paper>
);

const TRACK = [
  { stage: "Saved", count: 4 },
  { stage: "Applied", count: 3 },
  { stage: "Interview", count: 1, highlight: "Northwind" },
  { stage: "Offer", count: 0 },
];

const TrackVisual = () => (
  <Paper className="space-y-1.5">
    {TRACK.map(({ stage, count, highlight }) => (
      <div
        key={stage}
        className={`flex items-center justify-between rounded-lg px-3 py-2 text-[13px] ${
          highlight ? "bg-brand text-white" : "bg-paper text-ink"
        }`}
      >
        <span className="font-semibold">
          {stage}
          {highlight && <span className="ml-1.5 font-normal text-white/80">· {highlight}</span>}
        </span>
        <span className={`tabular-nums ${highlight ? "text-white" : "text-ink-soft"}`}>{count}</span>
      </div>
    ))}
  </Paper>
);

const STEPS = [
  {
    id: "check",
    step: "Check",
    icon: ScanSearch,
    title: "ATS checker",
    text: "Paste the job ad. See your match score and which keywords are missing.",
    visual: CheckVisual,
  },
  {
    id: "tailor",
    step: "Tailor",
    icon: Sparkles,
    title: "Tailor to a job",
    text: "AI rewrites your summary, bullets and skills for this one ad. You approve each change.",
    visual: TailorVisual,
  },
  {
    id: "apply",
    step: "Apply",
    icon: Mail,
    title: "Cover letter",
    text: "A letter in the same design as your resume, with your details filled in.",
    visual: ApplyVisual,
  },
  {
    id: "track",
    step: "Track",
    icon: BriefcaseBusiness,
    title: "Job tracker",
    text: "Follow every application from saved to offer, so nothing slips.",
    visual: TrackVisual,
  },
];

/* ---------- LinkedIn + Find jobs ---------- */

const ScoreRing = ({ value }) => {
  const r = 40;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-[104px] w-[104px] shrink-0">
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" strokeWidth="9" className="stroke-paper-deep" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (value / 100) * c}
          className="stroke-brand"
        />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-[28px] font-semibold leading-none">{value}</span>
        <span className="text-[11px] text-ink-soft">/ 100</span>
      </span>
    </div>
  );
};

const LINKEDIN_CHECKS = [
  { ok: true, text: "Headline uses your target role" },
  { ok: false, text: "About: add 2 measurable results" },
  { ok: false, text: "Experience: 3 roles have no bullets" },
  { ok: true, text: "Skills match your resume" },
];

const LinkedinCard = () => (
  <article className="relative grid gap-7 overflow-hidden rounded-3xl bg-brand p-7 sm:p-8 md:grid-cols-[0.85fr_1.25fr] md:items-center lg:col-span-7">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:18px_18px]" />
    <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full border-[40px] border-white/10" />
    <div className="relative">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand">
        <UserRoundSearch size={20} />
      </span>
      <h3 className="mt-5 font-display text-[24px] font-semibold leading-tight tracking-[-0.02em] !text-white">LinkedIn analyzer</h3>
      <p className="mt-2.5 text-[15px] leading-relaxed text-white/80">
        Recruiters look you up. Upload your profile as PDF and get a score with clear, step-by-step fixes.
      </p>
    </div>
    <Paper className="relative flex items-center gap-5 border-white shadow-[0_24px_48px_-20px_rgba(6,24,70,0.6)]">
      <ScoreRing value={68} />
      <ul className="min-w-0 space-y-2 text-[13px] leading-snug">
        {LINKEDIN_CHECKS.map(({ ok, text }) => (
          <li key={text} className="flex gap-2">
            {ok ? (
              <Check size={15} strokeWidth={2.5} className="mt-px shrink-0 text-brand" />
            ) : (
              <span className="mt-[3px] h-3 w-3 shrink-0 rounded-full border-2 border-[#d97706]" />
            )}
            {text}
          </li>
        ))}
      </ul>
    </Paper>
  </article>
);

const FindJobsCard = () => (
  <article className="relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-dashed border-white/15 p-7 sm:p-8 lg:col-span-5">
    <div>
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white">
          <Search size={20} />
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-marker px-3 py-1 text-[12px] font-bold text-ink">
          <Clock3 size={13} />
          Coming soon
        </span>
      </div>
      <h3 className="mt-5 font-display text-[24px] font-semibold leading-tight tracking-[-0.02em] !text-white">Find jobs</h3>
      <p className="mt-2.5 text-[15px] leading-relaxed text-white/70">
        Search open roles that fit your resume, and save them to your tracker in one click. We're building it now.
      </p>
    </div>
    <div aria-hidden="true" className="mt-6 space-y-2 opacity-60">
      {["Customer Success Manager · Berlin", "Head of Customer Success · Remote"].map((job) => (
        <div key={job} className="flex items-center justify-between rounded-xl border border-white/10 px-3.5 py-2.5 text-[13px] text-white/80">
          {job}
          <span className="h-2 w-10 rounded-full bg-white/15" />
        </div>
      ))}
    </div>
  </article>
);

/* ---------- section ---------- */

const StepCard = ({ index, step, icon: Icon, title, text, visual: Visual }) => (
  <li className="group flex flex-col">
    {/* step marker on the rail */}
    <div className="flex items-center gap-3">
      <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-brand font-display text-[15px] font-semibold text-white ring-[6px] ring-ink transition-transform duration-300 group-hover:scale-110">
        {index + 1}
      </span>
      <span className="relative z-10 bg-ink pr-3 text-[13px] font-semibold uppercase tracking-wider text-white/70">{step}</span>
    </div>

    <article className="mt-5 flex flex-1 flex-col rounded-3xl bg-white p-6 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
        <Icon size={19} strokeWidth={1.9} />
      </span>
      <h3 className="mt-4 text-[18px] font-semibold !text-ink">{title}</h3>
      <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">{text}</p>
      <div className="mt-auto pt-5">
        <div className="rounded-2xl bg-paper p-3">
          <Visual />
        </div>
      </div>
    </article>
  </li>
);

const CareerToolkit = ({ index = "02" }) => (
  <section id="career-tools" aria-labelledby="career-tools-heading" className="scroll-mt-24 bg-white p-3 sm:p-5">
    <div className="relative overflow-hidden rounded-[32px] bg-ink py-20 sm:rounded-[40px] sm:py-24">
      {/* light from the top and a dot texture that fades out */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(29,99,224,0.35),transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />

      <div className="container relative">
        <SectionOpener dark center index={index} label="Get the job" icon={Rocket} />

        <SectionHead
          dark
          center
          title={<span id="career-tools-heading">From job ad to interview.</span>}
          intro="A great resume is the start. These tools help you aim it at a real job — and keep track of where you've applied."
          className="mt-10 [&>h2]:mt-0"
        />
        <div className="mt-8 flex justify-center">
          <Link
            to={START_URL}
            className="group inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-[15px] font-semibold text-ink transition-colors hover:bg-paper"
          >
            Try the career tools
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* The four steps, connected by a rail */}
        <ol className="relative mt-16 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          <span aria-hidden="true" className="absolute left-0 right-0 top-[19px] hidden border-t border-dashed border-white/25 lg:block" />
          {STEPS.map((item, index) => (
            <StepCard key={item.id} index={index} {...item} />
          ))}
        </ol>

        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          <LinkedinCard />
          <FindJobsCard />
        </div>

        <CareerPathCard className="mt-5 border-white" />

        <p className="mt-6 text-center text-[12px] text-white/40">Examples use sample data.</p>
      </div>
    </div>
  </section>
);

export default CareerToolkit;
