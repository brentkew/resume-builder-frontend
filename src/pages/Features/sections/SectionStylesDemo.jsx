import { useState } from "react";
import { MapPin, MousePointerClick, SwatchBook } from "lucide-react";
import { Marker, SectionHead, SectionOpener } from "../../../components/site/ui";

/*
 * "Section styles": pick a section, pick a style, and the sample changes. The style names are the
 * app's own (resume-builder-admin/src/config/content/sectionStyles/*); the content is an example.
 */

const JOBS = [
  { title: "Head Nurse", place: "City Hospital", location: "Leeds", dates: "2021 – Present", text: "Leads a team of 14 nurses on a 28-bed ward." },
  { title: "Registered Nurse", place: "Park Clinic", location: "York", dates: "2016 – 2021", text: "Cared for 20 patients a day and trained new staff." },
];
const DEGREES = [
  { title: "BSc Nursing", place: "University of Leeds", location: "Leeds", dates: "2013 – 2016", text: "First-class degree, 2,300 practice hours." },
  { title: "Health and Social Care", place: "York College", location: "York", dates: "2011 – 2013", text: "Two-year course with a hospital placement." },
];
const PROJECTS = [
  { title: "Safer Handovers", place: "Project lead", location: "", dates: "2023", text: "New checklist used on 6 wards." },
  { title: "Flu Clinic", place: "Organiser", location: "", dates: "2022", text: "900 people vaccinated in 4 weekends." },
];
const SKILLS = [
  { name: "Patient care", level: 5, word: "Expert" },
  { name: "Team leadership", level: 4, word: "Advanced" },
  { name: "Emergency response", level: 4, word: "Advanced" },
  { name: "Staff training", level: 3, word: "Good" },
];
const LANGUAGES = [
  { name: "English", level: 5, word: "Native" },
  { name: "Spanish", level: 4, word: "C1" },
  { name: "Polish", level: 2, word: "A2" },
];

const DATED = ["Template", "Detailed", "Date right", "Date left", "Compact", "Timeline"];

const SECTIONS = [
  { id: "experience", label: "Experience", styles: DATED, type: "dated", data: JOBS },
  { id: "education", label: "Education", styles: DATED, type: "dated", data: DEGREES },
  { id: "skills", label: "Skills", styles: ["Template", "List", "Grid", "Tags", "Inline", "Level bars", "Progress"], type: "level", data: SKILLS },
  { id: "languages", label: "Languages", styles: ["Template", "List", "Grid", "Inline", "Dots", "Bars", "Progress"], type: "level", data: LANGUAGES },
  { id: "projects", label: "Projects", styles: ["Template", "Detailed", "Date right", "Compact", "List", "Grid", "Cards"], type: "dated", data: PROJECTS },
];

/* ---------- sample entries ---------- */

const Title = ({ children }) => <span className="font-semibold text-ink">{children}</span>;
const Place = ({ children }) => <span className="text-brand">{children}</span>;
const Meta = ({ children, className = "" }) => <span className={`text-[13px] text-ink-soft ${className}`}>{children}</span>;

const DatedSample = ({ style, data }) => {
  if (style === "Compact")
    return data.map((e) => (
      <p key={e.title} className="flex flex-wrap items-baseline justify-between gap-x-4">
        <span>
          <Title>{e.title}</Title>, <Place>{e.place}</Place>
        </span>
        <Meta>{e.dates}</Meta>
      </p>
    ));

  if (style === "Timeline")
    return (
      <div className="space-y-5 border-l-2 border-brand/25 pl-5">
        {data.map((e) => (
          <div key={e.title} className="relative">
            <span aria-hidden="true" className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-brand ring-4 ring-white" />
            <Meta className="block">{e.dates}</Meta>
            <Title>{e.title}</Title>
            <span className="block">
              <Place>{e.place}</Place>
            </span>
            <p className="mt-1 text-ink-soft">{e.text}</p>
          </div>
        ))}
      </div>
    );

  if (style === "Date left")
    return data.map((e) => (
      <div key={e.title} className="grid gap-x-5 sm:grid-cols-[120px_minmax(0,1fr)]">
        <span>
          <Meta className="block">{e.dates}</Meta>
          <Meta className="block">{e.location}</Meta>
        </span>
        <span>
          <Title>{e.title}</Title>
          <span className="block">
            <Place>{e.place}</Place>
          </span>
          <span className="mt-1 block text-ink-soft">{e.text}</span>
        </span>
      </div>
    ));

  if (style === "Date right" || style === "Template")
    return data.map((e) => (
      <div key={e.title} className={style === "Template" ? "bg-paper px-4 py-3" : ""}>
        <span className="flex flex-wrap items-baseline justify-between gap-x-4">
          <Title>{e.title}</Title>
          <Meta>{e.dates}</Meta>
        </span>
        <span className="flex flex-wrap items-baseline justify-between gap-x-4">
          <Place>{e.place}</Place>
          <Meta>{e.location}</Meta>
        </span>
        <p className="mt-1 text-ink-soft">{e.text}</p>
      </div>
    ));

  if (style === "List")
    return (
      <ul className="list-disc space-y-2 pl-5 marker:text-brand">
        {data.map((e) => (
          <li key={e.title}>
            <Title>{e.title}</Title> <Meta>({e.dates})</Meta>
          </li>
        ))}
      </ul>
    );

  if (style === "Grid" || style === "Cards")
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {data.map((e) => (
          <div key={e.title} className={style === "Cards" ? "rounded-xl border border-line bg-paper p-4" : ""}>
            <Title>{e.title}</Title>
            <Meta className="block">
              {e.place} · {e.dates}
            </Meta>
            <p className="mt-1 text-ink-soft">{e.text}</p>
          </div>
        ))}
      </div>
    );

  // Detailed
  return data.map((e) => (
    <div key={e.title}>
      <Title>{e.title}</Title>
      <span className="block">
        <Place>{e.place}</Place>
      </span>
      <Meta className="mt-0.5 flex flex-wrap items-center gap-x-3">
        {e.dates}
        {e.location && (
          <span className="inline-flex items-center gap-1">
            <MapPin size={12} /> {e.location}
          </span>
        )}
      </Meta>
      <p className="mt-1 text-ink-soft">{e.text}</p>
    </div>
  ));
};

const LevelSample = ({ style, data }) => {
  if (style === "Tags")
    return (
      <div className="flex flex-wrap gap-2">
        {data.map((s) => (
          <span key={s.name} className="rounded-full border border-brand/30 bg-brand-soft px-3 py-1.5 text-[14px] font-medium text-brand">
            {s.name}
          </span>
        ))}
      </div>
    );

  if (style === "Inline") return <p className="text-ink">{data.map((s) => s.name).join("  •  ")}</p>;

  if (style === "List" || style === "Grid")
    return (
      <ul className={`list-disc pl-5 marker:text-brand ${style === "Grid" ? "grid gap-x-8 gap-y-2 sm:grid-cols-2" : "space-y-2"}`}>
        {data.map((s) => (
          <li key={s.name} className="text-ink">
            {s.name}
          </li>
        ))}
      </ul>
    );

  return (
    <ul className="space-y-3.5">
      {data.map((s) => (
        <li key={s.name} className="grid grid-cols-2 items-center gap-4">
          <span className="text-ink">{s.name}</span>
          {style === "Progress" && (
            <span className="h-1.5 rounded-full bg-paper-deep">
              <span className="block h-full rounded-full bg-brand" style={{ width: `${s.level * 20}%` }} />
            </span>
          )}
          {["Level bars", "Bars", "Dots"].includes(style) && (
            <span className="flex gap-1.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <span
                  key={n}
                  className={`${style === "Dots" ? "h-2.5 w-2.5 rounded-full" : "h-1.5 flex-1 rounded-sm"} ${n <= s.level ? "bg-brand" : "bg-paper-deep"}`}
                />
              ))}
            </span>
          )}
          {style === "Template" && <Meta className="text-right">{s.word}</Meta>}
        </li>
      ))}
    </ul>
  );
};

/* ---------- section ---------- */

const pill = (active) =>
  `cursor-pointer rounded-lg border px-3.5 py-2 text-[14px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
    active ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-brand/50"
  }`;

const START_STYLES = { experience: "Timeline", education: "Date left", skills: "Level bars", languages: "Dots", projects: "Cards" };

const SectionStylesDemo = ({ index = "02" }) => {
  const [sectionId, setSectionId] = useState("experience");
  // One chosen style per section, so switching back and forth keeps it.
  const [chosen, setChosen] = useState(START_STYLES);
  const section = SECTIONS.find((item) => item.id === sectionId);
  const style = chosen[sectionId];
  const Sample = section.type === "dated" ? DatedSample : LevelSample;

  return (
    <section aria-labelledby="section-styles-heading" className="border-t border-line bg-paper py-20 sm:py-24">
      <div className="container">
        <SectionOpener index={index} label="Section styles" icon={SwatchBook} />
        <SectionHead
          title={
            <span id="section-styles-heading">
              Every section has its own <Marker>design options.</Marker>
            </span>
          }
          intro="Show your experience as a timeline, your skills as bars, your projects as cards. One click changes a section; the text stays the same."
          className="relative z-0 mt-10 [&>h2]:mt-0"
        />

        <div className="mt-12 overflow-hidden rounded-3xl border border-line bg-white lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="border-b border-line p-6 sm:p-8 lg:border-b-0 lg:border-r">
            <p className="flex items-center gap-2 text-[14px] font-semibold text-brand">
              <MousePointerClick size={17} /> Try it
            </p>

            <p id="demo-section-label" className="mt-6 text-[14px] font-semibold text-ink">
              Section
            </p>
            <div role="group" aria-labelledby="demo-section-label" className="mt-3 flex flex-wrap gap-2">
              {SECTIONS.map((item) => (
                <button key={item.id} type="button" aria-pressed={item.id === sectionId} onClick={() => setSectionId(item.id)} className={pill(item.id === sectionId)}>
                  {item.label}
                </button>
              ))}
            </div>

            <p id="demo-style-label" className="mt-7 text-[14px] font-semibold text-ink">
              Style
            </p>
            <div role="group" aria-labelledby="demo-style-label" className="mt-3 flex flex-wrap gap-2">
              {section.styles.map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={name === style}
                  onClick={() => setChosen((all) => ({ ...all, [sectionId]: name }))}
                  className={pill(name === style)}
                >
                  {name}
                </button>
              ))}
            </div>

            <p className="mt-7 border-t border-line pt-5 text-[14px] leading-relaxed text-ink-soft">
              “Template” is the template&apos;s own design. Many styles have extra options too, such as the number of columns,
              the bullet marker and which details to show.
            </p>
          </div>

          <div className="bg-paper-deep/60 p-5 sm:p-9">
            <div aria-live="polite" className="min-h-[330px] rounded-[4px] bg-white p-6 shadow-[0_24px_60px_-34px_rgba(14,26,43,0.5)] sm:p-9">
              <h3 className="border-b-2 border-ink pb-2 font-display text-[20px] font-semibold !text-ink">{section.label}</h3>
              <div className="mt-5 space-y-5 text-[15px] leading-relaxed">
                <Sample style={style} data={section.data} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionStylesDemo;
