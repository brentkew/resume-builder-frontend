import { useRef, useState } from "react";
import { ArrowRight, BarChart3, Check, ClipboardPaste, Loader2, Maximize2, ScanSearch, WandSparkles } from "lucide-react";
import Link from "../../../components/common/SmartLink";
import { SectionOpener, SectionHead } from "../../../components/site/ui";
import { APP_LINKS } from "../../../config/site";
import { Lightbox } from "./ASTCheckerShowCase/shared";

import addJobScreen from "../../../assets/images/resume-builder-modal-1.png";
import jobInputScreen from "../../../assets/images/resume-builder-modal-1.2.png";
import analysingScreen from "../../../assets/images/resume-builder-modal-1.3.png";
import resultsScreen from "../../../assets/images/resume-builder-analys-result-2.png";
import jobMatchScreen from "../../../assets/images/resume-builder-job-match-1.png";
import keywordsScreen from "../../../assets/images/resume-builder-keywords-3.png";
import improvementsScreen from "../../../assets/images/resume-builder-improvements-4.png";

/*
 * ATS checker: the four steps as one interactive block.
 * Left: a step list (tabs). Right: a stage with real app screenshots for the selected step —
 * a main screen and, for most steps, a second screen overlapping it. Click a screen to enlarge.
 */

const STEPS = [
  {
    id: "add",
    icon: ClipboardPaste,
    title: "Add the job description",
    text: "Paste the ad for the job you want. It tells the checker which skills and keywords matter.",
    points: ["Any job board, any language", "Saved with the resume"],
    main: { src: addJobScreen, alt: "ATS checker before a job description is added" },
    extra: { src: jobInputScreen, alt: "Form for the job title and job description" },
  },
  {
    id: "analyse",
    icon: Loader2,
    title: "Let it analyse",
    text: "Your resume is compared with the ad, line by line. It takes seconds.",
    points: ["ATS compatibility", "Keyword match", "Content quality"],
    main: { src: analysingScreen, alt: "The checker analysing a resume against the job" },
  },
  {
    id: "review",
    icon: BarChart3,
    title: "Review your scores",
    text: "Three scores and a short summary show where you stand — and what to look at first.",
    points: ["ATS score, job match, content quality", "Matched and missing keywords counted"],
    main: { src: resultsScreen, alt: "Analysis results with ATS score, job match and content quality" },
    // extra: { src: jobMatchScreen, alt: "Job match score in detail" },
  },
  {
    id: "improve",
    icon: WandSparkles,
    title: "Fix what's missing",
    text: "See the missing keywords and get suggestions ranked by priority. Change, then check again.",
    points: ["Missing keywords listed", "High-priority fixes first"],
    main: { src: improvementsScreen, alt: "Improvement suggestions sorted by priority" },
    extra: { src: keywordsScreen, alt: "Keyword analysis with matched and missing keywords" },
  },
];

/* One screenshot on the stage. Click to enlarge. */
const Screen = ({ shot, onOpen, className = "", imgClassName = "" }) => (
  <button
    type="button"
    onClick={() => onOpen(shot)}
    aria-label={`Enlarge: ${shot.alt}`}
    className={`group/screen absolute cursor-zoom-in overflow-hidden rounded-2xl bg-white text-left ring-1 ring-ink/10 transition-transform duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${className}`}
  >
    <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" className={`block w-full ${imgClassName}`} />
    <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-ink/80 text-white opacity-0 transition-opacity group-hover/screen:opacity-100 group-focus-visible/screen:opacity-100">
      <Maximize2 size={14} />
    </span>
  </button>
);

const Stage = ({ step, onOpen }) => (
  <div className="relative aspect-[5/6] overflow-hidden rounded-[22px] bg-paper-deep sm:aspect-[5/4]">
    {/* hairline grid + brand glow */}
    <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgba(14,26,43,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(14,26,43,0.05)_1px,transparent_1px)] [background-size:28px_28px]" />
    <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[48px] border-brand/10" />

    <div key={step.id} className="absolute inset-0 rp-fade-in">
      <Screen
        shot={step.main}
        onOpen={onOpen}
        className={`left-[6%] top-[7%] shadow-[0_30px_60px_-30px_rgba(14,26,43,0.45)] ${step.extra ? "w-[64%]" : "w-[76%] left-[12%]"}`}
      />
      {step.extra && (
        <Screen
          shot={step.extra}
          onOpen={onOpen}
          className="bottom-[6%] right-[5%] w-[46%] shadow-[0_30px_60px_-20px_rgba(14,26,43,0.55)] rp-card-in"
        />
      )}
    </div>
    {/* fade the tall screens out at the bottom edge */}
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-paper-deep to-transparent" />
  </div>
);

const ATSCheckerShowcase = ({ index = "03" }) => {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(null);
  const tabRefs = useRef([]);
  const step = STEPS[active];

  const onKeyDown = (event) => {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = (active + keys[event.key] + STEPS.length) % STEPS.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="ats-checker" aria-labelledby="ats-heading" className="scroll-mt-24 bg-paper py-20 sm:py-24">
      <div className="container">
        <SectionOpener index={index} label="ATS checker" icon={ScanSearch} />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHead
            title={
              <span id="ats-heading">
                Know your score{" "}
                <span className="relative inline-block">
                  <span aria-hidden="true" className="absolute -left-1 -right-1.5 bottom-[0.06em] -z-10 h-[0.32em] -rotate-1 rounded-[3px] bg-marker/90" />
                  before
                </span>{" "}
                a recruiter does.
              </span>
            }
            intro="Most companies filter resumes with software first. Check yours against the real job ad, see what's missing, and fix it — in four steps."
            className="relative z-0 [&>h2]:mt-0"
          />
          <Link
            to={APP_LINKS.signUp}
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-ink px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#1b2a40] lg:self-auto"
          >
            Check my resume
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-3 rounded-[28px] border border-line bg-white p-3 shadow-[0_30px_70px_-50px_rgba(14,26,43,0.45)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] lg:gap-6">
          {/* Steps */}
          <div className="p-3 sm:p-5 lg:py-7 lg:pl-6">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-ink-soft">How it works</p>
            <ol role="tablist" aria-label="ATS checker steps" aria-orientation="vertical" className="relative mt-5">
              {/* rail */}
              <span aria-hidden="true" className="absolute bottom-6 left-[17px] top-6 w-px bg-line" />
              {STEPS.map(({ id, icon: Icon, title, text, points }, index) => {
                const selected = index === active;
                return (
                  <li key={id} role="presentation" className="relative">
                    <button
                      ref={(el) => (tabRefs.current[index] = el)}
                      type="button"
                      role="tab"
                      id={`ats-tab-${id}`}
                      aria-selected={selected}
                      aria-controls="ats-stage"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActive(index)}
                      onKeyDown={onKeyDown}
                      className={`group flex w-full gap-4 rounded-2xl p-2 pr-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                        selected ? "" : "hover:bg-paper"
                      }`}
                    >
                      <span
                        className={`relative z-10 flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full text-[13px] font-bold tabular-nums transition-colors ${
                          selected ? "bg-brand text-white ring-4 ring-brand-soft" : "border border-line bg-white text-ink-soft group-hover:text-ink"
                        }`}
                      >
                        {selected ? <Icon size={16} /> : index + 1}
                      </span>
                      <span className="min-w-0 pt-1.5">
                        <span className={`block text-[16px] font-semibold ${selected ? "text-ink" : "text-ink-soft group-hover:text-ink"}`}>
                          {title}
                        </span>
                        {selected && (
                          <span className="block rp-fade-in">
                            <span className="mt-1.5 block text-[14px] leading-relaxed text-ink-soft">{text}</span>
                            <span className="mt-3 flex flex-wrap gap-1.5">
                              {points.map((point) => (
                                <span key={point} className="inline-flex items-center gap-1 rounded-md bg-brand-soft px-2 py-1 text-[12px] font-semibold text-brand-dark">
                                  <Check size={12} strokeWidth={3} />
                                  {point}
                                </span>
                              ))}
                            </span>
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="mt-6 flex items-center gap-3 border-t border-line pt-5 lg:ml-2">
              <button
                type="button"
                onClick={() => setActive((active + 1) % STEPS.length)}
                className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand hover:text-brand-dark"
              >
                {active === STEPS.length - 1 ? "Start again" : `Next: ${STEPS[active + 1].title}`}
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          {/* Stage */}
          <div id="ats-stage" role="tabpanel" aria-labelledby={`ats-tab-${step.id}`}>
            <Stage step={step} onOpen={setZoomed} />
          </div>
        </div>

        {/* <p className="mt-5 text-[12px] text-ink-soft">Screens from the ResumePilot app. Scores depend on your resume and the job.</p> */}
      </div>

      {zoomed && <Lightbox src={zoomed.src} alt={zoomed.alt} onClose={() => setZoomed(null)} />}
    </section>
  );
};

export default ATSCheckerShowcase;
