import { ArrowRight, Check, ChevronRight, Download, FileText, Footprints, Sparkles } from "lucide-react";
import Link from "../../../components/common/SmartLink";
import { SectionHead, SectionOpener } from "../../../components/site/ui";
import { PRODUCT, START_URL } from "../../../config/site";
import { TEMPLATES } from "../../Templates/templatesData";

/*
 * How it works: three steps from a blank page to a sent application, each with a small visual.
 * Template thumbnails are real; the text in step 2 and the file name in step 3 are examples.
 */

const THUMBS = ["minimalistPro", "corporateBlue", "sageSplit"]
  .map((id) => TEMPLATES.find((template) => template.id === id))
  .filter(Boolean);

/* ---------- visuals ---------- */

const PickVisual = () => (
  <div className="flex items-end justify-center gap-3">
    {THUMBS.map((template, i) => {
      const chosen = i === 1;
      return (
        <div
          key={template.id}
          className={`relative overflow-hidden rounded-[4px] bg-white ring-1 transition-transform duration-300 ${
            chosen
              ? "w-[38%] ring-2 ring-brand shadow-[0_18px_36px_-16px_rgba(29,99,224,0.6)] group-hover:-translate-y-1"
              : "w-[28%] opacity-80 ring-ink/10"
          }`}
        >
          <img src={template.preview} alt="" loading="lazy" decoding="async" className="aspect-[210/297] w-full object-cover object-top" />
          {chosen && (
            <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-white">
              <Check size={12} strokeWidth={3} />
            </span>
          )}
        </div>
      );
    })}
  </div>
);

const WriteVisual = () => (
  <div className="mx-auto w-full max-w-[280px] space-y-2 text-[13px]">
    <p className="rounded-xl bg-white px-3.5 py-2.5 text-ink-soft line-through decoration-ink/30 ring-1 ring-line">
      Managed key accounts.
    </p>
    <p className="flex items-center justify-center gap-1.5 text-[12px] font-semibold text-brand">
      <Sparkles size={13} />
      Improve with AI
    </p>
    <p className="rounded-xl bg-white px-3.5 py-2.5 font-medium text-ink shadow-[0_14px_30px_-18px_rgba(29,99,224,0.55)] ring-2 ring-brand transition-transform duration-300 group-hover:-translate-y-1">
      Grew 12 key accounts by 20% in 18 months.
    </p>
  </div>
);

const SendVisual = () => (
  <div className="mx-auto w-full max-w-[280px] space-y-2.5">
    <div className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-[0_14px_30px_-18px_rgba(14,26,43,0.45)] ring-1 ring-line transition-transform duration-300 group-hover:-translate-y-1">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#fdecec] text-[#d92d20]">
        <FileText size={17} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-semibold text-ink">Michelle-Smith-Resume.pdf</span>
        <span className="block text-[11px] text-ink-soft">1 page · ready to send</span>
      </span>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand text-white">
        <Download size={15} />
      </span>
    </div>
    <div className="flex justify-center gap-1.5">
      {["A4", "US Letter", "TXT"].map((format) => (
        <span key={format} className="rounded-md bg-white px-2 py-1 text-[11px] font-semibold text-ink-soft ring-1 ring-line">
          {format}
        </span>
      ))}
    </div>
  </div>
);

const STEPS = [
  {
    title: "Pick a template",
    text: `Start from one of ${PRODUCT.resumeTemplates} designs, then pick your colours and layout. Switch later — your text stays as it is.`,
    visual: PickVisual,
  },
  {
    title: "Fill it in, with AI help",
    text: "Add your experience or import an old resume. AI helps turn plain duties into clear results.",
    visual: WriteVisual,
  },
  {
    title: "Download and apply",
    text: "Get a print-ready PDF or plain text for online forms — and add a matching cover letter.",
    visual: SendVisual,
  },
];

/* ---------- section ---------- */

const HowItWorks = ({ index = "08" }) => (
  <section id="how-it-works" aria-labelledby="how-heading" className="scroll-mt-24 bg-paper py-20 sm:py-24">
    <div className="container">
      <SectionOpener center index={index} label="How it works" icon={Footprints} />

      <SectionHead
        center
        title={
          <span id="how-heading">
            From blank page to{" "}
            <span className="relative inline-block">
              <span aria-hidden="true" className="absolute -left-1 -right-1.5 bottom-[0.06em] -z-10 h-[0.32em] -rotate-1 rounded-[3px] bg-marker/90" />
              sent.
            </span>
          </span>
        }
        intro="Three steps. No design skills, no formatting fights — just your experience, put together well."
        className="relative z-0 mt-10 [&>h2]:mt-0"
      />

      <ol className="mt-14 grid gap-5 lg:grid-cols-3">
        {STEPS.map(({ title, text, visual: Visual }, index) => (
          <li key={title} className="group relative flex">
            <article className="flex w-full flex-col overflow-hidden rounded-[26px] border border-line bg-white transition-shadow duration-300 hover:shadow-[0_30px_60px_-36px_rgba(29,99,224,0.55)]">
              <div className="relative flex h-[210px] items-center justify-center overflow-hidden bg-paper-deep/60 px-6">
                <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgba(14,26,43,0.08)_1px,transparent_1px)] [background-size:16px_16px]" />
                <div aria-hidden="true" className="relative w-full">
                  <Visual />
                </div>
              </div>
              <div className="flex flex-1 gap-4 p-6 sm:p-7">
                <span className="font-display text-[44px] font-semibold leading-[0.85] tracking-[-0.04em] text-brand">{index + 1}</span>
                <div>
                  <h3 className="text-[19px] font-semibold !text-ink">{title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{text}</p>
                </div>
              </div>
            </article>

            {/* arrow to the next step (desktop) */}
            {index < STEPS.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute -right-[18px] top-[105px] z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-white ring-4 ring-paper lg:flex"
              >
                <ChevronRight size={16} strokeWidth={2.5} />
              </span>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-12 flex flex-col items-center gap-5 sm:flex-row sm:justify-center sm:gap-8">
        <Link
          to={START_URL}
          className="group inline-flex items-center gap-2 rounded-lg bg-ink px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#1b2a40]"
        >
          Start your resume
          <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {["Free to start", "Saves as you type", "Edit anytime"].map((item) => (
            <li key={item} className="flex items-center gap-1.5 text-[14px] font-semibold text-ink-soft">
              <Check size={15} strokeWidth={2.5} className="text-brand" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default HowItWorks;
