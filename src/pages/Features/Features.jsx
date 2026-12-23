import { ArrowRight, ArrowUpRight, BriefcaseBusiness, LayoutGrid, Route, Search, UserRoundSearch, WandSparkles, ScanSearch } from "lucide-react";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Link from "../../components/common/SmartLink";
import usePageTitle from "../../components/common/usePageTitle";
import PageHero from "../../components/site/PageHero";
import { Marker, SectionHead, SectionOpener } from "../../components/site/ui";
import { FEATURE_PAGES, pageById } from "../../config/pages";
import { HERO_TEMPLATES } from "../Home/sections/hero/heroData";
import HowItWorks from "../Home/sections/HowItWorks";
import FinalCTA from "../Home/sections/FinalCTA";
import RearrangeSections from "../Home/sections/RearrangeSections";
import SectionStylesDemo from "./sections/SectionStylesDemo";
import LayoutOptions from "./sections/LayoutOptions";
import QualityChecks from "./sections/QualityChecks";
import AllFeatures from "./sections/AllFeatures";
import strengthScreen from "../../assets/images/resume-strength-speed.png";
import resultsScreen from "../../assets/images/resume-builder-analys-result-2.png";
import CareerPathCard from "../Home/sections/CareerPathCard";

/*
 * Features hub: links to a full page for each product area, then the section styles (clickable
 * demo), section order, layouts, checks and the complete feature list (sections/AllFeatures.jsx).
 */

/** Right side of the hero: a numbered index of the product pages. */
const PageIndex = () => (
  <nav aria-label="Product pages" className="rounded-2xl border border-line bg-white p-2 shadow-[0_24px_60px_-30px_rgba(14,26,43,0.35)]">
    <p className="px-4 pb-2 pt-3 text-[12px] font-semibold uppercase tracking-wider text-ink-soft">On this site</p>
    <ol>
      {FEATURE_PAGES.map(({ id, path, name, icon: Icon, text }, i) => (
        <li key={id} className="border-t border-line first:border-t-0">
          <Link to={path} className="group flex items-center gap-4 rounded-xl px-4 py-3.5 transition-colors hover:bg-paper">
            <span className="w-6 text-[13px] font-bold tabular-nums text-brand">{String(i + 1).padStart(2, "0")}</span>
            <Icon size={18} className="shrink-0 text-ink" />
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-semibold text-ink">{name}</span>
              <span className="block truncate text-[13px] text-ink-soft">{text}</span>
            </span>
            <ArrowRight size={16} className="shrink-0 text-ink-soft transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
          </Link>
        </li>
      ))}
    </ol>
  </nav>
);

/** A whole card is one link to its page. */
const ToolCard = ({ id, className = "", dark = false, children }) => {
  const page = pageById(id);
  const Icon = page.icon;

  return (
    <Link
      to={page.path}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border p-6 transition-colors sm:p-7 ${
        dark ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-brand/40"
      } ${className}`}
    >
      <span className="flex items-start justify-between gap-4">
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${dark ? "bg-white/10 text-white" : "bg-brand-soft text-brand"}`}>
          <Icon size={19} />
        </span>
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
            dark ? "border-white/20 group-hover:bg-white group-hover:text-ink" : "border-line text-ink group-hover:border-brand group-hover:bg-brand group-hover:text-white"
          }`}
        >
          <ArrowUpRight size={17} />
        </span>
      </span>
      <span className={`mt-5 font-display text-[24px] font-semibold tracking-[-0.02em] ${dark ? "text-white" : "text-ink"}`}>{page.title}</span>
      <span className={`mt-2 max-w-md text-[15px] leading-relaxed ${dark ? "text-white/70" : "text-ink-soft"}`}>{page.text}</span>
      {children}
    </Link>
  );
};

const Screenshot = ({ src, alt, className = "" }) => (
  <span className={`mt-7 block h-[260px] overflow-hidden rounded-t-xl border border-b-0 border-line bg-paper sm:h-[300px] ${className}`}>
    <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]" />
  </span>
);

const CAREER_TOOLS = [
  { icon: ScanSearch, label: "Check against a job" },
  { icon: WandSparkles, label: "Tailor to a job" },
  { icon: UserRoundSearch, label: "LinkedIn analyzer" },
  { icon: Route, label: "Career Path" },
  { icon: BriefcaseBusiness, label: "Job tracker" },
  { icon: Search, label: "Find jobs", soon: true },
];

const ToolsGrid = () => (
  <section aria-labelledby="tools-heading" className="bg-white py-20 sm:py-24">
    <div className="container">
      <SectionOpener index="01" label="The tools" icon={LayoutGrid} />
      <SectionHead
        title={
          <span id="tools-heading">
            Seven pages, <Marker>one account.</Marker>
          </span>
        }
        intro="Open any tool for the full tour — what it does, how it looks, and what's free."
        className="relative z-0 mt-10 [&>h2]:mt-0"
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-12">
        <ToolCard id="resume-builder" className="pb-0 sm:pb-0 lg:col-span-7">
          <Screenshot src={strengthScreen} alt="Resume strength meter and sections in the editor (example)" className="mt-auto" />
        </ToolCard>

        <ToolCard id="ats-checker" className="pb-0 sm:pb-0 lg:col-span-5">
          <Screenshot src={resultsScreen} alt="ATS checker results with scores (example)" className="mt-auto" />
        </ToolCard>

        <ToolCard id="cover-letters" className="lg:col-span-4">
          <span aria-hidden="true" className="relative mt-7 block h-44 overflow-hidden rounded-xl bg-paper">
            {HERO_TEMPLATES.slice(0, 2).map((t, i) => (
              <img
                key={t.id}
                src={t.image}
                alt=""
                loading="lazy"
                className="absolute top-5 w-[46%] rounded-[3px] bg-white shadow-[0_18px_40px_-20px_rgba(14,26,43,0.5)] transition-transform duration-500 group-hover:-translate-y-1.5"
                style={{ left: i ? "46%" : "8%", rotate: `${i ? 4 : -4}deg`, zIndex: i ? 1 : 0 }}
              />
            ))}
          </span>
        </ToolCard>

        <ToolCard id="career-tools" dark className="lg:col-span-4">
          <span className="mt-6 block space-y-2">
            {CAREER_TOOLS.map(({ icon: Icon, label, soon }) => (
              <span key={label} className="flex items-center gap-3 rounded-lg bg-white/[0.06] px-3 py-2 text-[14px] text-white/90 ring-1 ring-white/10">
                <Icon size={15} className="text-[#8db4ff]" />
                {label}
                {soon && <span className="ml-auto rounded-full bg-marker px-2 py-0.5 text-[11px] font-semibold text-ink">Soon</span>}
              </span>
            ))}
          </span>
        </ToolCard>

        <ToolCard id="templates" className="lg:col-span-4">
          <span aria-hidden="true" className="mt-7 grid grid-cols-3 gap-2">
            {HERO_TEMPLATES.slice(0, 3).map((t) => (
              <img key={t.id} src={t.image} alt="" loading="lazy" className="w-full rounded-[3px] border border-line bg-white transition-transform duration-500 group-hover:-translate-y-1" />
            ))}
          </span>
        </ToolCard>

        <CareerPathCard className="lg:col-span-12" />

        <Link
          to={pageById("pricing").path}
          className="group flex flex-col items-start justify-between gap-5 rounded-3xl border border-line bg-paper p-6 transition-colors hover:border-brand/40 sm:flex-row sm:items-center sm:p-7 lg:col-span-12"
        >
          <span>
            <span className="block font-display text-[22px] font-semibold tracking-[-0.02em] text-ink">Start free. Upgrade when you apply.</span>
            <span className="mt-1 block text-[15px] text-ink-soft">See what's in Free and what Premium adds.</span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-[15px] font-semibold text-white transition-colors group-hover:bg-brand">
            Plans & pricing
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      </div>
    </div>
  </section>
);

// Old "/features#section" links (bookmarks, search results) → the page that replaced the section.
const OLD_ANCHORS = {
  "ai-builder": "/resume-builder",
  "ai-writing": "/resume-builder",
  customization: "/resume-builder",
  export: "/resume-builder",
  workflow: "/resume-builder",
  "ats-checker": "/ats-checker",
  "cover-letters": "/cover-letters",
  "career-tools": "/career-tools",
  templates: "/templates",
};

const Features = () => {
  usePageTitle("Features");
  const { hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const target = OLD_ANCHORS[hash.slice(1)];
    if (target) navigate(target, { replace: true });
  }, [hash, navigate]);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Features" }]}
        title={
          <>
            One place for your <Marker>whole job search.</Marker>
          </>
        }
        intro="Build your resume, check it against the job, write a matching cover letter and keep track of where you applied — all with one account."
        secondary={{ to: "/templates", label: "See all templates" }}
        points={["Free to start", "Resume history", "PDF download"]}
        aside={<PageIndex />}
      />
      <ToolsGrid />
      <SectionStylesDemo index="02" />
      <RearrangeSections index="03" />
      <LayoutOptions index="04" />
      <QualityChecks index="05" />
      <AllFeatures index="06" />
      <HowItWorks index="07" />
      <FinalCTA />
    </>
  );
};

export default Features;
