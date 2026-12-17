import { Check, Compass, HeartHandshake, Route, Sparkles, Users } from "lucide-react";
import usePageTitle from "../../components/common/usePageTitle";
import PageHero from "../../components/site/PageHero";
import { Marker, SectionHead, SectionOpener, TextLink } from "../../components/site/ui";
import FinalCTA from "../Home/sections/FinalCTA";
import { PRODUCT } from "../../config/site";
import { HERO_TEMPLATES, NUMBERS, PRINCIPLES, STEPS, STORY, WHATS_NEW } from "./data";

/* About page: why the product exists, what it does today, what is new and how we work. Text: ./data.js */

/** Three real templates, fanned out. */
const TemplateFan = () => (
  <div aria-hidden="true" className="relative mx-auto h-[340px] w-full max-w-[520px] sm:h-[440px]">
    <div className="absolute inset-x-6 bottom-0 top-10 rounded-[32px] bg-brand bg-[radial-gradient(rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:18px_18px]" />
    {HERO_TEMPLATES.map((src, i) => (
      <img
        key={src}
        src={src}
        alt=""
        decoding="async"
        className="absolute w-[46%] rounded-[4px] bg-white shadow-[0_30px_60px_-24px_rgba(6,24,70,0.6)]"
        style={[
          { left: "4%", top: "17%", rotate: "-7deg", zIndex: 1 },
          { right: "4%", top: "17%", rotate: "7deg", zIndex: 1 },
          { left: "27%", top: "3%", zIndex: 2 },
        ][i]}
      />
    ))}
  </div>
);

const Numbers = () => (
  <section aria-label={`${PRODUCT.name} in numbers`} className="border-b border-line bg-white">
    <dl className="container grid grid-cols-2 gap-x-6 gap-y-9 py-10 sm:py-12 lg:grid-cols-4">
      {NUMBERS.map(({ value, label, text }) => (
        <div key={label} className="flex flex-col border-l-2 border-brand pl-5">
          <dt className="order-2 mt-2.5 text-[15px] font-semibold text-ink">{label}</dt>
          <dd className="order-1 m-0 font-display text-[34px] font-semibold leading-none tracking-tight text-ink sm:text-[42px]">{value}</dd>
          <dd className="order-3 m-0 mt-1 text-[14px] text-ink-soft">{text}</dd>
        </div>
      ))}
    </dl>
  </section>
);

const Story = () => (
  <section aria-labelledby="story-heading" className="bg-white py-20 sm:py-24">
    <div className="container">
      <SectionOpener index="01" label="Why we built it" icon={Compass} />
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <SectionHead
          title={
            <span id="story-heading">
              Good people lose out to <Marker>bad formatting.</Marker>
            </span>
          }
          className="relative z-0 [&>h2]:mt-0"
        />
        <div className="space-y-5">
          {STORY.map((text) => (
            <p key={text} className="text-[17px] leading-relaxed text-ink-soft">
              {text}
            </p>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const WhatItDoes = () => (
  <section aria-labelledby="does-heading" className="border-t border-line bg-paper py-20 sm:py-24">
    <div className="container">
      <SectionOpener index="02" label="What it does" icon={Route} />
      <SectionHead
        title={
          <span id="does-heading">
            From a blank page to a <Marker>sent application.</Marker>
          </span>
        }
        intro="One place for the whole job search, so you don't need five different tools."
        className="relative z-0 mt-10 [&>h2]:mt-0"
      />

      <ol className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {STEPS.map(({ icon: Icon, title, text, items, link }) => (
          <li key={title} className="flex flex-col rounded-3xl border border-line bg-white p-6 sm:p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <Icon size={20} />
            </span>
            <h3 className="mt-6 font-display text-[24px] font-semibold tracking-[-0.02em] !text-ink">{title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{text}</p>
            <ul className="mb-7 mt-5 space-y-2.5 border-t border-line pt-5">
              {items.map((item) => (
                <li key={item} className="flex gap-2.5 text-[14px] leading-snug text-ink">
                  <Check size={15} strokeWidth={2.5} className="mt-0.5 shrink-0 text-brand" />
                  {item}
                </li>
              ))}
            </ul>
            <TextLink to={link.to} className="mt-auto">
              {link.label}
            </TextLink>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const WhatsNew = () => (
  <section aria-labelledby="new-heading" className="bg-ink py-20 sm:py-24">
    <div className="container">
      <SectionOpener dark index="03" label="Recently added" icon={Sparkles} />
      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <SectionHead
            dark
            title={<span id="new-heading">We keep making it better.</span>}
            intro="The newest tools in the editor. They work with every template."
            className="[&>h2]:mt-0"
          />
          <TextLink dark to="/features" className="mt-8">
            See all features
          </TextLink>
        </div>
        <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
          {WHATS_NEW.map(({ icon: Icon, title, text }) => (
            <li key={title} className="border-t border-white/15 pt-6">
              <Icon size={22} className="text-[#8db4ff]" />
              <h3 className="mt-4 text-[18px] font-semibold !text-white">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/70">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

const Principles = () => (
  <section aria-labelledby="principles-heading" className="bg-white py-20 sm:py-24">
    <div className="container">
      <SectionOpener index="04" label="How we work" icon={HeartHandshake} />
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <SectionHead
          title={
            <span id="principles-heading">
              A few things we <Marker>stand by.</Marker>
            </span>
          }
          className="relative z-0 [&>h2]:mt-0"
        />
        <ul className="divide-y divide-line border-y border-line">
          {PRINCIPLES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-5 py-6">
              <Icon size={22} className="mt-0.5 shrink-0 text-brand" />
              <div>
                <h3 className="text-[18px] font-semibold !text-ink">{title}</h3>
                <p className="mt-1.5 text-[16px] leading-relaxed text-ink-soft">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

const About = () => {
  usePageTitle("About us");

  return (
    <>
      <PageHero
        crumbs={[{ label: "About" }]}
        icon={Users}
        eyebrow={`About ${PRODUCT.name}`}
        title={
          <>
            You did the work. We help you <Marker>show it.</Marker>
          </>
        }
        intro={`${PRODUCT.name} is a resume builder for every kind of job. Write your resume, check it against the job ad, add a matching cover letter and keep track of where you applied.`}
        secondary={{ to: "/templates", label: "See all templates" }}
        aside={<TemplateFan />}
      />
      <Numbers />
      <Story />
      <WhatItDoes />
      <WhatsNew />
      <Principles />
      <FinalCTA />
    </>
  );
};

export default About;
