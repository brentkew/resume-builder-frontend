import { useState } from "react";
import { Check, Code2, GraduationCap, Landmark, Languages, MountainSnow, PanelLeft, ScanText, Search, Sprout } from "lucide-react";
import { Button, Marker, SectionHead, SectionOpener, TextLink } from "../../../components/site/ui";
import { START_URL } from "../../../config/site";

import euroStudent from "../../../assets/images/europe/euro-student.webp";
import euroStudent2 from "../../../assets/images/europe/euro-student-2.webp";
import euroJobSeeker from "../../../assets/images/europe/euro-job-seeker.webp";
import euroItProfessional from "../../../assets/images/europe/euro-it-professional.webp";
import euroItProfessional2 from "../../../assets/images/europe/euro-it-professional-2.webp";
import germanLebenslauf from "../../../assets/images/europe/german-lebenslauf.webp";
import germanLebenslauf2 from "../../../assets/images/europe/german-lebenslauf-2.webp";
import euroNordic from "../../../assets/images/europe/euro-nordic.webp";
import europassModern from "../../../assets/images/europe/europass-modern.webp";

/*
 * European CV templates, students first: choose who you are and the matching template shows.
 * The images are real templates from the app (category "European"); the people are examples.
 * Wording: "European CV", never "official Europass" — Europass is a brand of the European Union.
 */

const CVS = [
  {
    id: "euroStudent",
    icon: GraduationCap,
    who: "Students and graduates",
    text: "Education first, then skills, internships and projects.",
    name: "Euro Student",
    pages: [euroStudent, euroStudent2],
    facts: ["Grades and thesis up front", "Room for exchange semesters", "Two pages"],
  },
  {
    id: "euroJobSeeker",
    icon: Search,
    who: "Job seekers, any field",
    text: "Skills first, with your driving licence in the header.",
    name: "Euro Job Seeker",
    pages: [euroJobSeeker],
    facts: ["Skills before work history", "Driving licence shown", "One page"],
  },
  {
    id: "euroItProfessional",
    icon: Code2,
    who: "IT professionals",
    text: "Grouped tech skills, projects and talks.",
    name: "Euro IT Professional",
    pages: [euroItProfessional, euroItProfessional2],
    facts: ["Tech skills in clear groups", "GitHub link in the header", "Two pages"],
  },
  {
    id: "germanLebenslauf",
    icon: Landmark,
    who: "Germany, Austria, Switzerland",
    text: "A Lebenslauf with photo and personal details.",
    name: "German Lebenslauf",
    pages: [germanLebenslauf, germanLebenslauf2],
    facts: ["Photo and date of birth", "Dates written as 03.2022", "Two pages"],
  },
  {
    id: "euroNordic",
    icon: MountainSnow,
    who: "Nordic countries",
    text: "Very simple, with lots of white space and no photo.",
    name: "Euro Nordic",
    pages: [euroNordic],
    facts: ["No photo needed", "Clean and easy to scan", "One page"],
  },
  {
    id: "europassModern",
    icon: PanelLeft,
    who: "Classic look with a sidebar",
    text: "Round photo, pale blue sidebar and a timeline.",
    name: "Euro Modern",
    pages: [europassModern],
    facts: ["Photo in the sidebar", "Timeline with dates", "One page"],
  },
];

const POINTS = [
  { icon: Sprout, title: "Little experience? No problem", text: "Studies, projects, internships and volunteering each get their own section." },
  { icon: Languages, title: "Language levels Europe knows", text: "From A1 to C2, written out in plain words." },
  { icon: ScanText, title: "Easy for screening software", text: "Your text stays real text, so hiring software can read it." },
];

const Stage = ({ cv }) => {
  const [front, back] = cv.pages;

  return (
    <div className="relative aspect-[1/1.12] overflow-hidden rounded-[28px] bg-brand sm:aspect-[1/1.06]">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:18px_18px]" />
      <div aria-hidden="true" className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full border-[48px] border-white/10" />

      {back && (
        <img
          key={`${cv.id}-2`}
          src={back}
          alt=""
          loading="lazy"
          className="rp-fade-in absolute right-[4%] top-[12%] w-[56%] rotate-[5deg] rounded-[4px] bg-white shadow-[0_30px_60px_-30px_rgba(14,26,43,0.7)]"
        />
      )}
      <img
        key={cv.id}
        src={front}
        alt={`${cv.name} template with example content`}
        loading="lazy"
        className={`rp-fade-in absolute top-[6%] w-[64%] rounded-[4px] bg-white shadow-[0_40px_80px_-30px_rgba(14,26,43,0.8)] ${back ? "left-[5%]" : "left-[12%]"}`}
      />

      <div key={`${cv.id}-card`} className="rp-card-in absolute bottom-[5%] right-[4%] w-[230px] rounded-2xl bg-white p-4 shadow-[0_24px_50px_-18px_rgba(14,26,43,0.6)] sm:w-[250px]">
        <p className="text-[14px] font-semibold text-ink">{cv.name}</p>
        <ul className="mt-2.5 space-y-2 text-[13px] leading-snug text-ink-soft">
          {cv.facts.map((fact) => (
            <li key={fact} className="flex gap-2">
              <Check size={15} strokeWidth={2.5} className="mt-px shrink-0 text-brand" />
              {fact}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const EuropeanTemplates = ({ index = "02" }) => {
  const [cvId, setCvId] = useState(CVS[0].id);
  const cv = CVS.find((item) => item.id === cvId);

  return (
    <section id="european-cv" aria-labelledby="european-cv-heading" className="bg-paper py-20 sm:py-24">
      <div className="container">
        <SectionOpener index={index} label="European CVs" icon={GraduationCap} />

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16">
          <div className="min-w-0">
            <SectionHead
              title={
                <span id="european-cv-heading">
                  Your <Marker>first CV</Marker> for Europe, done right.
                </span>
              }
              intro="Applying for an internship, a master's or a first job abroad? Start from a CV that employers in Europe are used to reading."
              className="relative z-0 [&>h2]:mt-0"
            />

            <div role="group" aria-label="Who is the CV for?" className="mt-8 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
              {CVS.map(({ id, icon: Icon, who, text }) => {
                const selected = id === cvId;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setCvId(id)}
                    className={`flex w-full cursor-pointer items-center gap-3.5 px-4 py-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand ${
                      selected ? "bg-brand-soft" : "hover:bg-paper"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        selected ? "bg-brand text-white" : "bg-brand-soft text-brand"
                      }`}
                    >
                      <Icon size={17} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[15px] font-semibold text-ink">{who}</span>
                      <span className="block text-[13.5px] leading-snug text-ink-soft">{text}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="min-w-0">
            <Stage cv={cv} />
            <p className="mt-3 text-center text-[12px] text-ink-soft">Real {cv.name} template. The person is an example.</p>
          </div>
        </div>

        <ul className="mt-12 grid gap-x-10 gap-y-6 border-t border-line pt-9 md:grid-cols-3">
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

        <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Button to={START_URL}>Create your CV</Button>
          <TextLink to="/templates?category=European#gallery">See all European templates</TextLink>
        </div>
        <p className="mt-5 text-[12px] text-ink-soft">
          Some of these designs need Premium. They are our own designs and are not linked to the European Union or its Europass service.
        </p>
      </div>
    </section>
  );
};

export default EuropeanTemplates;
