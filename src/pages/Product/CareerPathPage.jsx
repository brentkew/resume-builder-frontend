import {
  Award,
  Compass,
  FileDown,
  FileUp,
  GitCompareArrows,
  Globe,
  ListChecks,
  Route,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import usePageTitle from "../../components/common/usePageTitle";
import PageHero from "../../components/site/PageHero";
import RelatedPages from "../../components/site/RelatedPages";
import { Button, Marker, SectionHead, SectionOpener } from "../../components/site/ui";
import FinalCTA from "../Home/sections/FinalCTA";
import { START_URL } from "../../config/site";
import resultScreen from "../../assets/images/career-path-result.webp";

/*
 * Career Path (AI career guide in the app, Premium). The screenshot is a real result for an example person.
 * Facts from the app: 3–5 paths from the resume, 6-week plan (30 tasks), skills, checked certificates with
 * official links, job titles, official websites, checklist PDF. No salaries, visa advice or company names.
 */

const STEPS = [
  {
    icon: FileUp,
    title: "Upload your resume",
    text: "Add your resume as a PDF and answer a few short questions: country, goal and the time you have each week.",
  },
  {
    icon: GitCompareArrows,
    title: "Compare your paths",
    text: "Get 3–5 career paths that fit your own experience, best fit first, with your strengths and gaps.",
  },
  {
    icon: ListChecks,
    title: "Follow your plan",
    text: "Pick one path and get a 6-week plan with small tasks. Tick them off as you go, or print the checklist.",
  },
];

const OUTPUTS = [
  { icon: Compass, title: "Paths that fit you", text: "Based on what is really in your resume, not a generic quiz." },
  { icon: ListChecks, title: "Weekly checklist", text: "6 weeks, 30 small tasks. Your ticks are saved." },
  { icon: TrendingUp, title: "Skills to learn", text: "Step by step, with how to show each skill to employers." },
  { icon: Award, title: "Certificates worth having", text: "Real certificates from a checked list, with their official pages." },
  { icon: Search, title: "Job titles to search", text: "The titles employers use, ready to copy into a job board." },
  { icon: Globe, title: "Official websites", text: "Government job and work portals of the country you chose." },
  { icon: FileDown, title: "Printable PDF", text: "Your whole plan as a clean checklist to track on paper." },
  { icon: Sparkles, title: "How it was made", text: "See what the AI read and checked, in plain words." },
];

const NOTES = [
  "Your email, phone number and links are removed before the AI reads your resume.",
  "No salary guesses, visa advice or company names. For rules, we link to the official websites.",
  "AI can be wrong. Use the plan as a starting point and check important facts yourself.",
];

/** Top part of the real result, cropped, in a simple frame. */
const ResultPreview = () => (
  <figure className="relative mx-auto w-full max-w-[600px]">
    <div className="overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-[0_30px_70px_-35px_rgba(14,26,43,0.45)]">
      <div className="aspect-[4/3] overflow-hidden rounded-xl">
        <img
          src={resultScreen}
          alt="Career Path result: chosen path, weekly checklist and how the plan was made (example)"
          decoding="async"
          className="w-full object-cover object-top"
        />
      </div>
    </div>
    <figcaption className="absolute -top-3 left-5 rounded-full bg-marker px-3 py-1 text-[12px] font-semibold text-ink">Example</figcaption>
  </figure>
);

const HowItWorks = () => (
  <section aria-labelledby="cp-how-heading" className="bg-white py-20 sm:py-24">
    <div className="container">
      <SectionOpener index="01" label="How it works" icon={Route} />
      <SectionHead
        title={
          <span id="cp-how-heading">
            From your resume <Marker>to a plan.</Marker>
          </span>
        }
        intro="Three steps, about a minute of waiting. Everything is saved in your account."
        className="relative z-0 mt-10 [&>h2]:mt-0"
      />
      <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        {STEPS.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className="bg-white p-7">
            <span className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Icon size={19} />
              </span>
              <span className="text-[13px] font-bold tabular-nums text-brand">{String(i + 1).padStart(2, "0")}</span>
            </span>
            <h3 className="mt-5 text-[19px] font-semibold !text-ink">{title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const WhatYouGet = () => (
  <section aria-labelledby="cp-get-heading" className="border-t border-line bg-paper py-20 sm:py-24">
    <div className="container">
      <SectionOpener index="02" label="What you get" icon={Sparkles} />
      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
        <div>
          <SectionHead
            title={
              <span id="cp-get-heading">
                A real plan, <Marker>not a guess.</Marker>
              </span>
            }
            intro="Scroll through a full result. Yours is made from your own resume, country and goal."
            className="[&>h2]:mt-0"
          />
          <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {OUTPUTS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3.5">
                <Icon size={20} className="mt-0.5 shrink-0 text-brand" />
                <span>
                  <span className="block text-[16px] font-semibold text-ink">{title}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-ink-soft">{text}</span>
                </span>
              </li>
            ))}
          </ul>
          <Button to={START_URL} className="mt-10">
            Find my career path
          </Button>
        </div>

        {/* The whole result, scrollable */}
        <figure className="relative">
          <div className="overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-[0_30px_70px_-35px_rgba(14,26,43,0.45)]">
            <div tabIndex={0} aria-label="Full example result, scrollable" className="max-h-[720px] overflow-y-auto overscroll-contain rounded-xl">
              <img src={resultScreen} alt="Full Career Path result with weekly checklist, job titles, skills and certificates (example)" loading="lazy" decoding="async" className="block w-full" />
            </div>
          </div>
          <figcaption className="absolute -top-3 left-5 rounded-full bg-marker px-3 py-1 text-[12px] font-semibold text-ink">Example · scroll inside</figcaption>
        </figure>
      </div>
    </div>
  </section>
);

const GoodToKnow = () => (
  <section aria-labelledby="cp-notes-heading" className="border-t border-line bg-white py-16 sm:py-20">
    <div className="container grid gap-8 lg:grid-cols-[200px_minmax(0,1fr)]">
      <h2 id="cp-notes-heading" className="flex items-center gap-2.5 font-display text-[22px] font-semibold tracking-[-0.02em] !text-ink">
        <ShieldCheck size={22} className="text-brand" />
        Good to know
      </h2>
      <ul className="grid gap-6 md:grid-cols-3">
        {NOTES.map((note) => (
          <li key={note} className="border-l-2 border-brand/30 pl-4 text-[15px] leading-relaxed text-ink-soft">
            {note}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const CareerPathPage = () => {
  usePageTitle("Career Path");

  return (
    <>
      <PageHero
        crumbs={[{ label: "Features", to: "/features" }, { label: "Career Path" }]}
        icon={Route}
        eyebrow="Career Path"
        title={
          <>
            Find the job that fits <Marker>your experience.</Marker>
          </>
        }
        intro="Upload your resume and get career paths that match what you have already done, then a clear 6-week plan to reach the one you choose."
        primary={{ to: START_URL, label: "Find my career path" }}
        points={["Made from your resume", "6-week plan", "Part of Premium"]}
        aside={<ResultPreview />}
      />
      <HowItWorks />
      <WhatYouGet />
      <GoodToKnow />
      <RelatedPages current="career-path" tone="white" />
      <FinalCTA />
    </>
  );
};

export default CareerPathPage;
