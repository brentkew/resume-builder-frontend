import { Award, Compass, FileDown, Globe, ListChecks, Route, Search, Sparkles, TrendingUp } from "lucide-react";

import bestPath from "../../assets/images/career-path/best-path.webp";
import pathsPhone from "../../assets/images/career-path/paths-phone.webp";
import checklist from "../../assets/images/career-path/checklist.webp";
import checklistPhone from "../../assets/images/career-path/checklist-phone.webp";
import skills from "../../assets/images/career-path/skills.webp";
import skillsPhone from "../../assets/images/career-path/skills-phone.webp";
import certificatesPhone from "../../assets/images/career-path/certificates-phone.webp";
import jobTitlesPhone from "../../assets/images/career-path/job-titles-phone.webp";
import websitesPhone from "../../assets/images/career-path/websites-phone.webp";
import checklistPdf from "../../assets/images/career-path/checklist-pdf.webp";
import howMadePhone from "../../assets/images/career-path/how-made-phone.webp";

/*
 * The parts of a Career Path result, all shown one after another (no tabs):
 *   the main parts as rows, text beside a picture, sides alternating;
 *   the smaller parts (small: true) as one joined board: title and icon on top, an arrow into a light colored panel.
 * Tall pictures are cut at a fixed height with a soft fade, so every row fits on the screen.
 * All pictures show one example (an energy student, Netherlands), taken from the app.
 * Each picture is [src, width, height]; "phone" is taken at phone width so the text stays readable when small.
 */
const PARTS = [
  {
    id: "paths",
    icon: Compass,
    title: "Paths that fit you",
    text: "Based on what is really in your resume. See why each path fits and what could stand in your way.",
    alt: "The best matching career path, with why it fits and the biggest obstacle",
    wide: [bestPath, 1544, 764],
    phone: [pathsPhone, 796, 1004],
  },
  {
    id: "checklist",
    cut: true,
    icon: ListChecks,
    title: "Weekly checklist",
    text: "Six weeks of small tasks. Tick them off as you go; your ticks are saved.",
    alt: "Six-week checklist with the tasks of week 1, two of them ticked off",
    wide: [checklist, 1544, 1476],
    phone: [checklistPhone, 796, 892],
  },
  {
    id: "skills",
    icon: TrendingUp,
    title: "Skills to learn",
    text: "Step by step, with why each skill matters and how to learn it.",
    alt: "Skills to learn as steps, each with the reason and how to learn it",
    wide: [skills, 1544, 840],
    phone: [skillsPhone, 796, 1078],
  },
  {
    id: "certificates",
    small: true,
    panel: "bg-teal-50",
    icon: Award,
    titleLines: ["Certificates", "worth having"],
    text: "Real certificates from a checked list, with their official pages.",
    alt: "Recommended certificate with its provider, the reason and a link to the official page",
    phone: [certificatesPhone, 796, 692],
  },
  {
    id: "job-titles",
    small: true,
    panel: "bg-amber-50",
    icon: Search,
    titleLines: ["Job titles", "to search"],
    text: "The titles employers use, ready to copy into a job board.",
    alt: "Five job titles to search for, each with a short note and a copy button",
    phone: [jobTitlesPhone, 796, 1020],
  },
  {
    id: "websites",
    small: true,
    panel: "bg-pink-50",
    icon: Globe,
    titleLines: ["Official", "websites"],
    text: "Government job and work portals of the country you chose.",
    alt: "Official websites for the Netherlands",
    phone: [websitesPhone, 796, 704],
  },
  {
    id: "pdf",
    cut: true,
    icon: FileDown,
    title: "Printable PDF",
    text: "Your whole plan as a clean checklist to track on paper.",
    alt: "First page of the printable checklist PDF with tick boxes and date lines",
    wide: [checklistPdf, 1192, 1000],
    phone: [checklistPdf, 1192, 1000],
  },
  {
    id: "how-made",
    small: true,
    panel: "bg-violet-50",
    icon: Sparkles,
    titleLines: ["How it", "was made"],
    text: "See what the AI read and checked, in plain words.",
    alt: "The steps behind the plan: resume read, contact details removed, matched and checked",
    phone: [howMadePhone, 796, 852],
  },
];

const Shot = ({ part, size, className = "" }) => {
  const [src, width, height] = part[size];
  return (
    <img
      src={src}
      width={width}
      height={height}
      alt={`${part.alt} (example)`}
      loading="lazy"
      decoding="async"
      className={`h-auto w-full ${className}`}
    />
  );
};

const FRAME = "relative overflow-hidden rounded-2xl border border-line bg-white";

/** Main part: phone picture on phones, wide one from 640px; the bottom fades out where it is cut (cut: also on wide screens). */
const Picture = ({ part }) => (
  <div className={`${FRAME} max-h-[340px] p-1.5 shadow-[0_24px_50px_-32px_rgba(14,26,43,0.4)] sm:max-h-[380px]`}>
    <Shot part={part} size="phone" className="block sm:hidden" />
    <Shot part={part} size="wide" className="hidden sm:block" />
    <span
      aria-hidden="true"
      className={`absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-white to-transparent ${part.cut ? "" : "sm:hidden"}`}
    />
  </div>
);

const PartText = ({ part: { icon: Icon, title, text } }) => (
  <div>
    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white">
      <Icon size={19} aria-hidden="true" />
    </span>
    <h3 className="mt-4 font-display text-[24px] font-semibold leading-tight tracking-[-0.02em] !text-ink sm:text-[28px]">
      {title}
    </h3>
    <p className="mt-2.5 max-w-md text-[16px] leading-relaxed text-ink-soft">{text}</p>
  </div>
);

/**
 * Smaller part, a column of the board. Every second panel looks raised: its soft shadow falls on the panels
 * beside it (thin at the top, wide at the bottom).
 */
const BoardColumn = ({ part, index }) => {
  const { icon: Icon, titleLines, text, panel } = part;
  const isRaised = index % 2 === 1;
  return (
    <article className="flex flex-col text-center">
      <div className="bg-white px-5 pb-5 pt-7">
        <h4 className="font-display text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] !text-ink">
          {titleLines[0]} <span className="block">{titleLines[1]}</span>
        </h4>
        <span aria-hidden="true" className="mx-auto mt-4 block h-px w-20 bg-ink/15" />
        <Icon size={40} strokeWidth={1.6} aria-hidden="true" className="mx-auto mt-4 text-ink/75" />
      </div>
      <div className={`relative flex-1 px-3.5 pb-6 pt-10 ${panel}`}>
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-2.5 bg-linear-to-b from-ink/15 to-transparent" />
        {!isRaised && (
          <span aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-9 bg-linear-to-l from-ink/20 to-transparent [clip-path:polygon(100%_0,100%_100%,0_100%)] sm:block" />
        )}
        {!isRaised && index > 0 && (
          <span aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-9 bg-linear-to-r from-ink/20 to-transparent [clip-path:polygon(0_0,100%_100%,0_100%)] xl:block" />
        )}
        <span aria-hidden="true" className="absolute left-1/2 top-[-1px] h-6 w-14 -translate-x-1/2 bg-white [clip-path:polygon(0_0,100%_0,50%_100%)]" />
        <p className="mx-auto max-w-[270px] text-[14px] leading-relaxed text-ink/75 xl:min-h-[46px]">{text}</p>
        <div className="relative mx-auto mt-5 max-w-[400px] overflow-hidden rounded-[20px] shadow-[0_12px_26px_-14px_rgba(14,26,43,0.45)]">
          <Shot part={part} size="phone" className="block" />
        </div>
      </div>
    </article>
  );
};

const CareerPathResult = () => (
  <>
    <div className="mt-12 space-y-12 sm:space-y-14">
      {PARTS.filter(({ small }) => !small).map((part, i) => (
        <article key={part.id} className={`grid items-center gap-6 md:gap-12 lg:gap-16 ${
            i % 2 ? "md:grid-cols-[minmax(0,560px)_minmax(260px,1fr)]" : "md:grid-cols-[minmax(260px,1fr)_minmax(0,560px)]"
          }`}>
          <div className={i % 2 ? "md:order-2" : ""}>
            <PartText part={part} />
          </div>
          <Picture part={part} />
        </article>
      ))}
    </div>

    <header className="mx-auto mt-20 max-w-2xl text-center">
      <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-[13px] font-semibold text-brand">
        <Route size={15} aria-hidden="true" />
        Part of Career Path
      </p>
      <h3 className="mt-4 font-display text-[28px] font-semibold leading-tight tracking-[-0.03em] !text-ink sm:text-[34px]">
        Also inside your career plan
      </h3>
      <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
        Next to your weekly checklist and skills, the same plan also shows you these four parts.
      </p>
    </header>

    <div className="mt-9 grid overflow-hidden rounded-3xl shadow-[0_24px_50px_-30px_rgba(14,26,43,0.45)] sm:grid-cols-2 xl:grid-cols-4">
      {PARTS.filter(({ small }) => small).map((part, i) => (
        <BoardColumn key={part.id} part={part} index={i} />
      ))}
    </div>
  </>
);

export default CareerPathResult;
