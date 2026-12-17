import { BadgeCheck, Check, X } from "lucide-react";
import { SectionHead, SectionOpener, TextLink } from "../../../components/site/ui";

/* The four checks of the app, each with a small example (scores and text are made up). */

export const Score = ({ value, label }) => (
  <span className="flex items-center gap-4">
    <svg viewBox="0 0 40 40" className="h-16 w-16 -rotate-90" role="img" aria-label={`Example score: ${value} of 100`}>
      <circle cx="20" cy="20" r="16" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="5" />
      <circle cx="20" cy="20" r="16" fill="none" stroke="#8db4ff" strokeWidth="5" strokeLinecap="round" pathLength="100" strokeDasharray={`${value} 100`} />
    </svg>
    <span>
      <span className="block font-display text-[28px] font-semibold leading-none text-white">{value}</span>
      <span className="mt-1 block text-[13px] text-white/65">{label}</span>
    </span>
  </span>
);

export const CheckRow = ({ ok, children }) => (
  <span className="flex items-center gap-2.5 text-[14px] text-white/85">
    {ok ? <Check size={15} strokeWidth={2.5} className="shrink-0 text-[#8db4ff]" /> : <X size={15} strokeWidth={2.5} className="shrink-0 text-marker" />}
    {children}
  </span>
);

const LINKEDIN = [
  { name: "Headline", value: 60 },
  { name: "About", value: 85 },
  { name: "Experience", value: 72 },
];

const CHECKS = [
  {
    title: "Resume strength",
    text: "A live score that shows how complete your resume is and what to add next.",
    visual: (
      <>
        <Score value={84} label="Resume strength" />
        <CheckRow ok>Summary added</CheckRow>
        <CheckRow>Add two more skills</CheckRow>
      </>
    ),
  },
  {
    title: "Spelling and grammar",
    text: "Mistakes are underlined on the page, with a suggestion for each one.",
    visual: (
      <>
        <span className="text-[15px] leading-relaxed text-white/85">
          Managed a team of 14 and <span className="underline decoration-marker decoration-wavy decoration-2 underline-offset-4">acheived</span> every target.
        </span>
        <span className="flex flex-wrap items-center gap-2 text-[14px]">
          <span className="text-white/60 line-through">acheived</span>
          <span className="rounded-md bg-brand px-2.5 py-1 font-semibold text-white">achieved</span>
        </span>
      </>
    ),
  },
  {
    title: "ATS checker",
    text: "Paste a job ad to see your match, the missing keywords and what to fix.",
    link: { to: "/ats-checker", label: "See the ATS checker" },
    visual: (
      <>
        <Score value={78} label="Match with the job ad" />
        <CheckRow ok>Project planning</CheckRow>
        <CheckRow>Budgeting is missing</CheckRow>
      </>
    ),
  },
  {
    title: "LinkedIn analyzer",
    text: "A score for each part of your profile, and the quickest ways to improve it.",
    link: { to: "/career-tools", label: "See the career tools" },
    visual: LINKEDIN.map(({ name, value }) => (
      <span key={name} className="block">
        <span className="flex justify-between text-[13px] text-white/75">
          <span>{name}</span>
          <span className="tabular-nums">{value}</span>
        </span>
        <span className="mt-1.5 block h-1.5 rounded-full bg-white/15">
          <span className="block h-full rounded-full bg-[#8db4ff]" style={{ width: `${value}%` }} />
        </span>
      </span>
    )),
  },
];

const QualityChecks = ({ index = "04" }) => (
  <section aria-labelledby="checks-heading" className="bg-white p-3 sm:p-5">
    <div className="rounded-[32px] bg-ink py-20 sm:rounded-[40px] sm:py-24">
      <div className="container">
        <SectionOpener dark index={index} label="Checks" icon={BadgeCheck} />
        <SectionHead
          dark
          title={<span id="checks-heading">Four checks before you press send.</span>}
          intro="Find the gaps and the typos before a recruiter does."
          className="mt-10 [&>h2]:mt-0"
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {CHECKS.map(({ title, text, link, visual }) => (
            <li key={title} className="flex flex-col rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10">
              <div className="flex min-h-[170px] flex-col justify-center gap-3.5 border-b border-white/10 pb-6">{visual}</div>
              <h3 className="mt-6 text-[18px] font-semibold !text-white">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/70">{text}</p>
              {link && (
                <TextLink dark to={link.to} className="mt-auto pt-5">
                  {link.label}
                </TextLink>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[13px] text-white/60">Example scores and text.</p>
      </div>
    </div>
  </section>
);

export default QualityChecks;
