import { Award, Compass, FileDown, Globe, ListChecks, Search, Sparkles, TrendingUp } from "lucide-react";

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
 *   the smaller parts (small: true) as four cards in one row.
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
    icon: Award,
    title: "Certificates worth having",
    text: "Real certificates from a checked list, with their official pages.",
    alt: "Recommended certificate with its provider, the reason and a link to the official page",
    phone: [certificatesPhone, 796, 692],
  },
  {
    id: "job-titles",
    small: true,
    icon: Search,
    title: "Job titles to search",
    text: "The titles employers use, ready to copy into a job board.",
    alt: "Five job titles to search for, each with a short note and a copy button",
    phone: [jobTitlesPhone, 796, 1020],
  },
  {
    id: "websites",
    small: true,
    icon: Globe,
    title: "Official websites",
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
    icon: Sparkles,
    title: "How it was made",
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

const PartText = ({ part: { icon: Icon, title, text }, large = false }) => (
  <div>
    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white">
      <Icon size={19} aria-hidden="true" />
    </span>
    <h3 className={`mt-4 font-display font-semibold tracking-[-0.02em] !text-ink ${large ? "text-[24px] leading-tight sm:text-[28px]" : "text-[18px]"}`}>
      {title}
    </h3>
    <p className={`leading-relaxed text-ink-soft ${large ? "mt-2.5 max-w-md text-[16px]" : "mt-1.5 text-[14px]"}`}>{text}</p>
  </div>
);

const CareerPathResult = () => (
  <>
    <div className="mt-12 space-y-12 sm:space-y-14">
      {PARTS.filter(({ small }) => !small).map((part, i) => (
        <article key={part.id} className={`grid items-center gap-6 md:gap-12 lg:gap-16 ${
            i % 2 ? "md:grid-cols-[minmax(0,560px)_minmax(260px,1fr)]" : "md:grid-cols-[minmax(260px,1fr)_minmax(0,560px)]"
          }`}>
          <div className={i % 2 ? "md:order-2" : ""}>
            <PartText part={part} large />
          </div>
          <Picture part={part} />
        </article>
      ))}
    </div>

    <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {PARTS.filter(({ small }) => small).map((part) => (
        <article key={part.id} className="flex flex-col rounded-2xl border border-line bg-white p-5">
          <PartText part={part} />
          <div className="mt-auto pt-5">
            <div className="relative h-[220px] overflow-hidden rounded-xl border border-line bg-white">
              <Shot part={part} size="phone" className="block" />
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-14 bg-linear-to-t from-white to-transparent" />
            </div>
          </div>
        </article>
      ))}
    </div>
  </>
);

export default CareerPathResult;
