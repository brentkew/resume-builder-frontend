import { useEffect, useRef, useState } from "react";
import HeroBackdrop from "./HeroBackdrop";
import { ArrowDown, ArrowRight, BadgeCheck, FileDown, GraduationCap, LayoutTemplate, Mail } from "lucide-react";
import { Button, TextLink } from "../../../components/site/ui";
import Link from "../../../components/common/SmartLink";
import { PRODUCT, START_URL } from "../../../config/site";
import { DESIGNS, LOOKS } from "../../../config/templateCounts";
import FeatureList, { FeatureTabs } from "./hero/FeatureList";
import HeroStage from "./hero/HeroStage";
import { HERO_FEATURES, HERO_STAGE_TEMPLATES } from "./hero/heroData";

/*
 * Hero with an interactive tour of the main features.
 *   Left:  promise, call to action, and the feature list (tabs).
 *   Right: a real template from the app + a card showing the active feature, and a template picker.
 * It plays by itself (one feature every few seconds) until the visitor clicks something; it pauses
 * while the pointer or keyboard focus is inside, and when it's scrolled out of view.
 * With "reduce motion" switched on it doesn't play at all.
 */

const FACTS = [
  { icon: LayoutTemplate, value: LOOKS.resume, label: "Resume templates", text: `${DESIGNS.resume} designs in many colours and layouts` },
  { icon: Mail, value: LOOKS.coverLetter, label: "Cover letter templates", text: "In colours that match your resume" },
  { icon: FileDown, value: "PDF", label: "Print-ready download", text: "A4 or US Letter, plus plain text" },
  { icon: BadgeCheck, value: "Free", label: "To start", text: "Upgrade only when you apply" },
];

/** Raised bar under the hero with the product's key numbers. */
const HeroFacts = () => (
  <div className="relative z-10 -mt-14 pb-4">
    <dl className="container">
      {/* gap-px over a line-coloured background draws the dividers between cells */}
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line shadow-[0_30px_60px_-30px_rgba(14,26,43,0.35)] lg:grid-cols-4">
        {FACTS.map(({ icon: Icon, value, label, text }) => (
          <div key={label} className="group flex flex-col gap-3 bg-white p-5 sm:flex-row sm:items-start sm:gap-4 sm:p-6 lg:p-7">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white sm:h-11 sm:w-11">
              <Icon size={20} strokeWidth={1.9} />
            </span>
            <div className="min-w-0">
              <dt className="sr-only">{label}</dt>
              <dd>
                <span className="block font-display text-[26px] font-semibold leading-none tracking-tight text-ink sm:text-[30px]">{value}</span>
                <span className="mt-2 block text-[14px] font-semibold text-ink">{label}</span>
                <span className="mt-0.5 block text-[13px] leading-snug text-ink-soft">{text}</span>
              </dd>
            </div>
          </div>
        ))}
      </div>
    </dl>
  </div>
);

/**
 * Arrow at the bottom of the window that scrolls to the first section below the hero (mirror of the
 * back-to-top button). Always on screen when the page opens; fades out once the visitor scrolls.
 */
const ScrollDown = () => {
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const update = () => setAtTop(window.scrollY < 160);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const scroll = () => {
    const target = document.getElementById("builder");
    if (!target) return;
    target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  };
  return (
    <button
      type="button"
      onClick={scroll}
      aria-label="Scroll down to see more"
      title="Scroll down"
      className={`group fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 transition-[opacity,visibility] duration-300 focus:outline-none print:hidden ${
        atTop ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white shadow-[0_14px_30px_-10px_rgba(29,99,224,0.75)] ring-4 ring-white transition-colors duration-300 group-hover:bg-ink group-focus-visible:ring-2 group-focus-visible:ring-brand group-focus-visible:ring-offset-2">
        <ArrowDown size={19} strokeWidth={2.4} className="rp-nudge" />
      </span>
    </button>
  );
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const TemplatePicker = ({ activeId, onPick }) => (
  <div className="relative z-10 mt-5 flex w-fit max-w-full items-center gap-x-3 rounded-2xl sm:gap-x-4 lg:-mt-12 border border-line bg-white py-2.5 pl-4 pr-5 shadow-[0_10px_30px_-18px_rgba(14,26,43,0.35)] sm:ml-[8%]">
    <p className="hidden shrink-0 text-[13px] font-semibold text-ink sm:block">Try a template</p>
    <div className="flex gap-2 sm:gap-2.5">
      {HERO_STAGE_TEMPLATES.map((template) => {
        const active = template.id === activeId;
        return (
          <button
            key={template.id}
            type="button"
            onClick={() => onPick(template.id)}
            aria-pressed={active}
            aria-label={template.name}
            title={template.name}
            className={`h-[44px] w-[32px] shrink-0 overflow-hidden sm:h-[52px] sm:w-[38px] rounded-[3px] border bg-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
              active ? "border-brand ring-2 ring-brand ring-offset-2 ring-offset-white" : "border-line opacity-70 hover:opacity-100"
            }`}
          >
            <img src={template.image} alt="" className="h-full w-full object-cover object-top" />
          </button>
        );
      })}
    </div>
    <Link to="/templates" className="shrink-0 whitespace-nowrap text-[13px] font-semibold text-brand underline-offset-4 hover:underline">
      +{PRODUCT.resumeTemplates - HERO_STAGE_TEMPLATES.length} more
    </Link>
  </div>
);

const Hero = () => {
  const [featureIndex, setFeatureIndex] = useState(0);
  const [templateId, setTemplateId] = useState(HERO_STAGE_TEMPLATES[0].id);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(true);
  const sectionRef = useRef(null);

  // Pause while the hero is scrolled out of view.
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const feature = HERO_FEATURES[featureIndex];
  const template = HERO_STAGE_TEMPLATES.find((item) => item.id === templateId) || HERO_STAGE_TEMPLATES[0];

  // Any choice by the visitor stops the tour, so it never moves under their hands.
  const selectFeature = (index) => {
    setPlaying(false);
    setFeatureIndex(index);
  };
  const pickTemplate = (id) => {
    setPlaying(false);
    setTemplateId(id);
  };

  // Each round of the tour also moves to the next template, so the whole range is shown.
  const advance = () => {
    const next = (featureIndex + 1) % HERO_FEATURES.length;
    setFeatureIndex(next);
    if (next === 0) {
      const current = HERO_STAGE_TEMPLATES.findIndex((item) => item.id === templateId);
      setTemplateId(HERO_STAGE_TEMPLATES[(current + 1) % HERO_STAGE_TEMPLATES.length].id);
    }
  };

  return (
    <>
    <section
      ref={sectionRef}
      id="hero-section"
      aria-labelledby="hero-heading"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setFocused(false)}
      className="relative isolate overflow-hidden bg-paper"
    >
      <HeroBackdrop />

      <div className="container grid gap-10 pb-32 pt-12 sm:pt-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-12 lg:pb-32 lg:pt-14 xl:gap-20">
        {/* Left: promise + features */}
        <div className="min-w-0 max-w-[560px]">
          <a
            href="#european-cv"
            className="group mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-white py-1 pl-1 pr-3.5 text-[13px] font-semibold text-ink transition-colors hover:border-brand/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:text-[14px]"
          >
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-marker px-2.5 py-1 text-ink">
              <GraduationCap size={15} strokeWidth={2} />
              New
            </span>
            European CVs for students
            <ArrowRight size={15} className="shrink-0 text-brand transition-transform group-hover:translate-x-0.5" />
          </a>

          <h1
            id="hero-heading"
            className="relative z-0 font-display text-[44px] font-semibold leading-[1.02] tracking-[-0.035em] !text-ink sm:text-[58px] xl:text-[64px]"
          >
            A resume you're
            <br />
            <span className="relative inline-block text-brand">
              <span
                aria-hidden="true"
                className="absolute -left-1.5 -right-2 bottom-[0.06em] -z-10 h-[0.34em] -rotate-1 rounded-[4px] bg-marker/90"
              />
              proud to send.
            </span>
          </h1>

          <p className="mt-6 max-w-[500px] text-[18px] leading-relaxed text-ink-soft">
            Everything between “I need a new resume” and “I got the interview” — in one place.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button to={START_URL}>Create your resume</Button>
            <TextLink to="/templates">See all templates</TextLink>
          </div>

          <div className="mt-11 hidden lg:block">
            <FeatureList
              features={HERO_FEATURES}
              activeIndex={featureIndex}
              onSelect={selectFeature}
              onAdvance={advance}
              playing={playing}
              paused={hovered || focused || !visible}
            />
          </div>
        </div>

        {/* Right: real template + active feature */}
        <div className="w-full min-w-0 max-w-[600px] lg:justify-self-end lg:pt-4">
          <FeatureTabs features={HERO_FEATURES} activeIndex={featureIndex} onSelect={selectFeature} />
          <HeroStage feature={feature} template={template} />
          <TemplatePicker activeId={template.id} onPick={pickTemplate} />
        </div>
      </div>
    </section>
    <ScrollDown />
    <HeroFacts />
    </>
  );
};

export default Hero;
