import { useState } from "react";
import { ArrowRight, Download, FileText, FolderOpen, Link2, Mail, UserRoundCheck } from "lucide-react";
import Link from "../../../components/common/SmartLink";
import { SectionHead, SectionOpener } from "../../../components/site/ui";
import { PRODUCT, START_URL } from "../../../config/site";
import { HERO_TEMPLATES } from "./hero/heroData";
import { LOOKS } from "../../../config/templateCounts";

/*
 * Cover letters: pick a design and the real resume template plus its matching letter change
 * together — the point of the section is "your letter looks like your resume".
 * Resume images are real templates; the people and letter text are examples.
 */

const POINTS = [
  { icon: UserRoundCheck, title: "Starts from your resume", text: "Name, contact details and design are filled in." },
  { icon: FileText, title: LOOKS.coverLetter ? `${LOOKS.coverLetter} letter templates` : `${PRODUCT.coverLetterTemplates} letter designs`, text: `${PRODUCT.coverLetterTemplates} designs in many colours, each made to sit next to a resume.` },
  { icon: Download, title: "PDF, ready to attach", text: "A4 or US Letter, the same as your resume." },
  { icon: FolderOpen, title: "One letter per job", text: "All kept in Documents, next to your resumes." },
];

const tint = (hex, alpha) => `${hex}${alpha}`;

const Letter = ({ template }) => (
  <div
    aria-hidden="true"
    className="rp-letter-in absolute right-[4%] top-[9%] aspect-[210/297] w-[60%] overflow-hidden rounded-[4px] bg-white shadow-[0_40px_80px_-30px_rgba(14,26,43,0.55)] ring-1 ring-ink/5"
  >
    <div className="px-[8%] pb-[6%] pt-[8%]" style={{ backgroundColor: template.accent }}>
      <p className="font-display text-[clamp(13px,1.9vw,22px)] font-semibold leading-tight text-white">{template.person}</p>
      <p className="mt-0.5 text-[clamp(8px,0.95vw,11px)] text-white/80">{template.role}</p>
    </div>
    <div className="space-y-[4.5%] px-[8%] py-[7%] text-[clamp(7.5px,0.92vw,11px)] leading-[1.55] text-ink-soft">
      <p className="font-semibold text-ink">Dear Hiring Team at {template.company},</p>
      <p>
        I'd like to apply for the {template.role} position at {template.company}. Your focus on long-term
        results is exactly how I like to work.
      </p>
      <p>{template.after} I'd bring the same approach to your team from day one.</p>
      <p>I'd welcome the chance to talk about how I can help {template.company} reach its next goals.</p>
      <p>
        Kind regards,
        <br />
        <span className="font-semibold" style={{ color: template.accent }}>
          {template.person}
        </span>
      </p>
    </div>
  </div>
);

export const LetterStage = ({ template }) => (
  <div
    className="relative aspect-[1/1.02] overflow-hidden rounded-[28px] transition-colors duration-500"
    style={{ backgroundColor: tint(template.accent, "14") }}
  >
    {/* dot texture + ring in the template colour */}
    <div
      aria-hidden="true"
      className="absolute inset-0 opacity-60 [background-size:20px_20px]"
      style={{ backgroundImage: `radial-gradient(${tint(template.accent, "33")} 1px, transparent 1px)` }}
    />
    <div
      aria-hidden="true"
      className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full border-[56px] transition-colors duration-500"
      style={{ borderColor: tint(template.accent, "1f") }}
    />

    <img
      key={template.id}
      src={template.image}
      alt={`${template.name} resume template`}
      className="rp-fade-in absolute left-[5%] top-[16%] w-[54%] -rotate-[4deg] rounded-[4px] bg-white shadow-[0_30px_60px_-30px_rgba(14,26,43,0.5)] ring-1 ring-ink/5"
    />
    <Letter key={`letter-${template.id}`} template={template} />

    <span className="absolute bottom-[5%] left-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white px-3.5 py-2 text-[12px] font-semibold text-ink shadow-[0_12px_30px_-12px_rgba(14,26,43,0.4)] sm:text-[13px]">
      <Link2 size={14} style={{ color: template.accent }} />
      Same fonts and colour
    </span>
  </div>
);

const CoverLetterShowcase = ({ index = "04" }) => {
  const [templateId, setTemplateId] = useState(HERO_TEMPLATES[0].id);
  const template = HERO_TEMPLATES.find((t) => t.id === templateId);

  return (
    <section id="cover-letters" aria-labelledby="cover-letters-heading" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="container">
        <SectionOpener index={index} label="Cover letters" icon={Mail} />

        {/* Phones: heading + picker, then the pages, then the points (so a tap shows its result).
            Desktop: copy on the left, pages on the right. */}
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-x-16 lg:gap-y-0">
          <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
            <SectionHead
              title={
                <span id="cover-letters-heading">
                  A cover letter that{" "}
                  <span className="relative inline-block">
                    <span aria-hidden="true" className="absolute -left-1 -right-1.5 bottom-[0.06em] -z-10 h-[0.32em] -rotate-1 rounded-[3px] bg-marker/90" />
                    matches
                  </span>{" "}
                  your resume.
                </span>
              }
              intro="Recruiters notice when an application looks like one piece. Write your letter in the same editor, in the same design — and send both together."
              className="relative z-0 [&>h2]:mt-0"
            />

            {/* design picker */}
            <div className="mt-8">
              <p className="text-[13px] font-semibold text-ink">Pick a design — both pages change</p>
              <div role="group" aria-label="Resume and letter design" className="mt-3 flex flex-wrap gap-2">
                {HERO_TEMPLATES.map((t) => {
                  const selected = t.id === templateId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setTemplateId(t.id)}
                      className={`inline-flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3.5 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                        selected ? "border-ink bg-ink text-white" : "border-line bg-white text-ink-soft hover:border-ink/30 hover:text-ink"
                      }`}
                    >
                      <span className="h-5 w-5 rounded-full ring-2 ring-white" style={{ backgroundColor: t.accent }} />
                      {t.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* visual */}
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <LetterStage template={template} />
            <p className="mt-3 text-center text-[12px] text-ink-soft">
              Real {template.name} template. Name and letter are examples.
            </p>
          </div>

          <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
            <ul className="grid gap-x-6 gap-y-5 border-t border-line pt-8 sm:grid-cols-2 lg:mt-9">
              {POINTS.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <Icon size={17} />
                  </span>
                  <span>
                    <span className="block text-[15px] font-semibold text-ink">{title}</span>
                    <span className="mt-0.5 block text-[14px] leading-relaxed text-ink-soft">{text}</span>
                  </span>
                </li>
              ))}
            </ul>

            <Link
              to={START_URL}
              className="group mt-9 inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#1b2a40]"
            >
              Write your cover letter
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CoverLetterShowcase;
