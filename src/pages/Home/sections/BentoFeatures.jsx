import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  CloudCheck,
  Copy,
  Download,
  FileText,
  Gauge,
  GripVertical,
  History,
  Link2,
  PenLine,
  Undo2,
} from "lucide-react";
import Link from "../../../components/common/SmartLink";
import { SectionHead, SectionOpener } from "../../../components/site/ui";
import { PRODUCT, START_URL } from "../../../config/site";
import { TEMPLATES } from "../../Templates/templatesData";
import { LOOKS } from "../../../config/templateCounts";
import strengthScreen from "../../../assets/images/resume-strength-speed.png";

/*
 * "The builder" — what the editor does, in a bento grid. Complements the hero (which covers
 * design / AI / ATS / letters / tracking): here it's customising, templates, import, grammar,
 * download & share. Template images are real; the rest is example content.
 */

const byId = (id) => TEMPLATES.find((template) => template.id === id);

const LAYOUTS = [
  { id: "one", label: "One", name: "one-column", template: byId("midnightMarine") },
  { id: "two", label: "Two", name: "two-column", template: byId("corporateBlue") },
].filter((layout) => layout.template);

const FAN = ["berlinTimeline", "mintExecutive", "executiveSplit"].map(byId).filter(Boolean);

// Real renders of both templates in every colour: scripts/render-color-previews.py (same ids and colours).
const COLORS = [
  { name: "Blue", hex: "#1d63e0" },
  { name: "Teal", hex: "#21a594" },
  { name: "Navy", hex: "#0e1a2b" },
  { name: "Amber", hex: "#b45309" },
  { name: "Pink", hex: "#be185d" },
];
const colorPreview = (templateId, hex) => `/resume-templates/colors/${templateId}-${hex.slice(1)}.webp`;

/** Load all versions as soon as someone reaches for the controls, so a click changes the page at once. */
const preloadColors = () =>
  LAYOUTS.forEach(({ template }) =>
    COLORS.forEach(({ hex }) => {
      new Image().src = colorPreview(template.id, hex);
    })
  );

const ALSO = [
  { icon: CloudCheck, label: "Auto-save", text: "Every change is saved as you type." },
  { icon: Undo2, label: "Undo & redo", text: "Step back and forward through edits." },
  { icon: History, label: "Version history", text: "Go back to an earlier version." },
  { icon: GripVertical, label: "Drag & drop sections", text: "Reorder sections in seconds." },
  { icon: FileText, label: "A4 & US Letter", text: "The right page size for your country." },
];

/* ------------------------------------------------------------------ */

const Card = ({ className = "", dark = false, children }) => (
  <article
    className={`group relative flex w-full flex-col overflow-hidden rounded-3xl border p-7 transition-all duration-300 sm:p-8 ${
      dark
        ? "border-ink bg-ink text-white"
        : "border-line bg-white hover:border-brand/30 hover:shadow-[0_24px_50px_-28px_rgba(29,99,224,0.45)]"
    } ${className}`}
  >
    {children}
  </article>
);

const CardTitle = ({ kicker, title, text, dark = false }) => (
  <div>
    <p className={`text-[12px] font-semibold uppercase tracking-wider ${dark ? "text-white/55" : "text-brand"}`}>{kicker}</p>
    <h3 className={`mt-2.5 font-display text-[24px] font-semibold leading-tight tracking-[-0.02em] ${dark ? "!text-white" : "!text-ink"}`}>
      {title}
    </h3>
    <p className={`mt-2.5 max-w-md text-[15px] leading-relaxed ${dark ? "text-white/70" : "text-ink-soft"}`}>{text}</p>
  </div>
);

/** Panel of the design controls next to the page; the columns and the colours really change it. */
const DesignCard = () => {
  const [layoutId, setLayoutId] = useState(LAYOUTS[1]?.id || "one");
  const [color, setColor] = useState(COLORS[0]);
  const layout = LAYOUTS.find((item) => item.id === layoutId) || LAYOUTS[0];

  return (
    <Card className="lg:col-span-7">
      <CardTitle
        kicker="Customise"
        title="Make it look like you."
        text="Fonts, colours, spacing, photo and columns — change anything and watch the page update as you type."
      />

      <div className="mt-7 grid flex-1 gap-4 rounded-2xl bg-paper p-4 sm:grid-cols-[200px_1fr] sm:p-5">
        {/* controls */}
        <div onPointerEnter={preloadColors} onFocus={preloadColors} className="space-y-4 rounded-xl border border-line bg-white p-4 text-[13px]">
          <div>
            <p className="font-semibold text-ink">Columns</p>
            <div role="group" aria-label="Columns" className="mt-2 grid grid-cols-2 gap-1 rounded-lg bg-paper p-1">
              {LAYOUTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === layoutId}
                  onClick={() => setLayoutId(item.id)}
                  className={`rounded-md px-2 py-1.5 text-[12px] font-semibold transition-colors ${
                    item.id === layoutId ? "bg-white text-ink shadow-sm" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="flex justify-between font-semibold text-ink">
              Colour <span className="font-normal text-ink-soft">{color.name}</span>
            </p>
            <div role="group" aria-label="Colour" className="mt-2.5 flex gap-2.5">
              {COLORS.map((item) => {
                const selected = item.hex === color.hex;
                return (
                  <button
                    key={item.hex}
                    type="button"
                    aria-label={item.name}
                    aria-pressed={selected}
                    title={item.name}
                    onClick={() => setColor(item)}
                    className={`flex h-6 w-6 cursor-pointer items-center justify-center rounded-full ring-offset-2 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                      selected ? "ring-2 ring-brand" : "hover:scale-110"
                    }`}
                    style={{ backgroundColor: item.hex }}
                  >
                    {selected && <Check size={13} strokeWidth={3} className="text-white" />}
                  </button>
                );
              })}
            </div>
          </div>
          <div aria-hidden="true">
            <p className="font-semibold text-ink">Font</p>
            <p className="mt-2 flex items-center justify-between rounded-md border border-line px-2.5 py-1.5 text-ink-soft">
              Mulish <span className="text-[10px]">▼</span>
            </p>
          </div>
          <div aria-hidden="true">
            <p className="flex justify-between font-semibold text-ink">
              Spacing <span className="font-normal text-ink-soft">Normal</span>
            </p>
            <div className="relative mt-2.5 h-1 rounded-full bg-paper-deep">
              <span className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-brand" />
              <span className="absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-white" />
            </div>
          </div>
        </div>

        {/* page */}
        <div className="relative h-[300px] overflow-hidden rounded-xl border border-line bg-white sm:h-auto sm:min-h-[300px]">
          <img
            key={layout.id}
            src={colorPreview(layout.template.id, color.hex)}
            alt={`${layout.template.name} template, ${layout.name} layout, ${color.name.toLowerCase()}`}
            loading="lazy"
            className="rp-fade-in absolute inset-0 h-full w-full object-cover object-top"
          />
          <span className="absolute bottom-3 left-3 rounded-md bg-ink/85 px-2 py-1 text-[11px] font-semibold text-white">
            {layout.template.name}
          </span>
        </div>
      </div>
    </Card>
  );
};

const TemplatesCard = () => (
  <Card dark className="min-h-[460px] lg:col-span-5">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:18px_18px]" />
    <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border-[40px] border-brand/40" />

    <div className="relative">
      <CardTitle
        dark
        kicker="Templates"
        title={`${LOOKS.resume} templates. ${PRODUCT.resumeTemplates} designs.`}
        text="Every design comes in many ready-made colours and layouts — or make your own. Switch anytime; your content moves over."
      />
      <Link
        to="/templates"
        className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-white underline-offset-4 hover:underline"
      >
        Browse all templates
        <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>

    {/* fanned real templates */}
    <div aria-hidden="true" className="relative mt-8 h-[220px] flex-1">
      {FAN.map((template, index) => {
        const pose = [
          "left-[4%] rotate-[-8deg] group-hover:-translate-x-3 group-hover:rotate-[-11deg]",
          "left-1/2 z-10 -translate-x-1/2 group-hover:-translate-y-3",
          "right-[4%] rotate-[8deg] group-hover:translate-x-3 group-hover:rotate-[11deg]",
        ][index];
        return (
          <img
            key={template.id}
            src={template.preview}
            alt=""
            loading="lazy"
            className={`absolute top-4 w-[44%] rounded-[4px] border border-white/20 bg-white shadow-[0_20px_40px_-12px_rgba(0,0,0,0.6)] transition-transform duration-500 ${pose}`}
          />
        );
      })}
    </div>
  </Card>
);

const ImportCard = () => (
  <Card className="lg:col-span-4">
    <CardTitle
      kicker="Import"
      title="Start from your old resume."
      text="Upload a PDF and AI sorts it into sections. Then pick a new design."
    />
    <div aria-hidden="true" className="mt-7 flex-1 rounded-2xl bg-paper p-4">
      <div className="flex items-center gap-3 rounded-xl border border-line bg-white p-3">
        <span className="relative flex h-10 w-8 items-center justify-center rounded-[3px] border border-line bg-white">
          <FileText size={15} className="text-ink-soft" />
          <span className="absolute -bottom-1 -right-1.5 rounded bg-[#c2410c] px-1 text-[8px] font-bold text-white">PDF</span>
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[13px] font-semibold text-ink">old-resume-2023.pdf</span>
          <span className="block text-[12px] text-ink-soft">2 pages</span>
        </span>
      </div>
      <p className="my-2 flex items-center gap-1.5 pl-3 text-[12px] font-semibold text-brand">
        <ArrowDown size={14} />
        AI reads it
      </p>
      <ul className="space-y-1.5">
        {[
          ["Experience", "3 roles"],
          ["Education", "2 entries"],
          ["Skills", "12 skills"],
        ].map(([section, count]) => (
          <li key={section} className="flex items-center justify-between rounded-lg bg-white px-3 py-2 text-[13px] ring-1 ring-line">
            <span className="flex items-center gap-2 font-semibold text-ink">
              <Check size={14} strokeWidth={2.5} className="text-brand" />
              {section}
            </span>
            <span className="text-ink-soft">{count}</span>
          </li>
        ))}
      </ul>
    </div>
  </Card>
);

const GrammarCard = () => (
  <Card className="lg:col-span-4">
    <CardTitle
      kicker="Proofreading"
      title="Catch typos before they do."
      text="Spelling and grammar are checked right on your resume, with one-click fixes."
    />
    <div aria-hidden="true" className="mt-7 flex-1 rounded-2xl bg-paper p-4">
      <div className="rounded-xl border border-line bg-white p-4 text-[14px] leading-relaxed text-ink">
        Managed a team of five developers and{" "}
        <span className="underline decoration-[#e11d48] decoration-wavy decoration-[1.5px] underline-offset-4">lead</span> the
        move to a new{" "}
        <span className="underline decoration-[#e11d48] decoration-wavy decoration-[1.5px] underline-offset-4">plattform</span>.
      </div>
      <div className="relative ml-[38%] mt-2 w-[180px] rounded-xl border border-line bg-white p-3 shadow-[0_14px_30px_-14px_rgba(14,26,43,0.35)]">
        <span className="absolute -top-1.5 left-6 h-3 w-3 rotate-45 border-l border-t border-line bg-white" />
        <p className="text-[12px] text-ink-soft">Did you mean</p>
        <p className="mt-0.5 text-[15px] font-semibold text-ink">led</p>
        <span className="mt-2 inline-block rounded-md bg-brand px-2.5 py-1 text-[12px] font-semibold text-white">Accept</span>
      </div>
    </div>
  </Card>
);

const ExportCard = () => (
  <Card className="lg:col-span-4">
    <CardTitle
      kicker="Download & share"
      title="Send it any way they ask."
      text="Print-ready PDF, plain text for online forms, or a link to your resume."
    />
    <div aria-hidden="true" className="mt-7 flex-1 space-y-2.5 rounded-2xl bg-paper p-4">
      <div className="flex items-center gap-3 rounded-xl border border-line bg-white p-3">
        <Download size={16} className="shrink-0 text-ink-soft" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-semibold text-ink">Michelle-Smith-Resume.pdf</span>
          <span className="block text-[12px] text-ink-soft">1 page · A4</span>
        </span>
        <span className="rounded-md bg-brand px-2.5 py-1 text-[12px] font-semibold text-white">PDF</span>
      </div>
      <div className="flex items-center gap-3 rounded-xl border border-line bg-white p-3">
        <FileText size={16} className="shrink-0 text-ink-soft" />
        <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-ink">Plain text for forms</span>
        <span className="rounded-md border border-line px-2.5 py-1 text-[12px] font-semibold text-ink">TXT</span>
      </div>
      <div className="flex items-center gap-3 rounded-xl border border-line bg-white p-3">
        <Link2 size={16} className="shrink-0 text-ink-soft" />
        <span className="min-w-0 flex-1 truncate text-[13px] text-ink-soft">…/resume/michelle-smith</span>
        <span className="flex items-center gap-1 rounded-md border border-line px-2.5 py-1 text-[12px] font-semibold text-ink">
          <Copy size={12} />
          Copy
        </span>
      </div>
    </div>
  </Card>
);

/* ------------------------------------------------------------------ */

/** Resume strength meter + per-section scores, with the real editor screenshot. */
const STRENGTH_POINTS = [
  { icon: Gauge, title: "A strength score", text: "See how complete your resume is — and how much is left to go." },
  { icon: Check, title: "A score for every section", text: "Each section shows its own percentage, so gaps are easy to spot." },
  { icon: GripVertical, title: "Fill it in your order", text: "Drag sections up or down to edit them in the order you like. Your resume layout stays the same." },
];

const StrengthCard = () => (
  <Card className="!p-0">
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="p-7 sm:p-8 lg:py-10 lg:pl-10">
        <CardTitle
          kicker="Resume strength"
          title="Know when your resume is ready."
          text="A meter in the editor tracks your progress while you write, section by section."
        />
        <ul className="mt-7 space-y-4">
          {STRENGTH_POINTS.map(({ icon: Icon, title, text }) => (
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
      </div>
      <div className="relative h-full min-h-[320px] overflow-hidden bg-paper px-6 pt-8 sm:px-10 lg:min-h-[440px] lg:pt-10">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgba(14,26,43,0.08)_1px,transparent_1px)] [background-size:18px_18px]" />
        <img
          src={strengthScreen}
          alt="The editor's resume strength meter at 71%, with a score for every section"
          loading="lazy"
          decoding="async"
          className="relative mx-auto w-full max-w-[440px] rounded-t-2xl shadow-[0_30px_60px_-30px_rgba(14,26,43,0.45)] ring-1 ring-ink/10 transition-transform duration-500 group-hover:-translate-y-1.5"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-paper to-transparent" />
      </div>
    </div>
  </Card>
);

const BentoFeatures = ({ index = "01" }) => (
  <section id="builder" aria-labelledby="builder-heading" className="scroll-mt-16 bg-white pb-24 pt-20 sm:pt-24">
    <div className="container">
      <SectionOpener index={index} label="The builder" icon={PenLine} />

      <div className="mt-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHead
          title={
            <span id="builder-heading">
              One editor.{" "}
              <span className="relative inline-block">
                <span aria-hidden="true" className="absolute -left-1 -right-1.5 bottom-[0.06em] -z-10 h-[0.32em] -rotate-1 rounded-[3px] bg-marker/90" />
                Every detail
              </span>{" "}
              handled.
            </span>
          }
          intro="Everything you need to go from a blank page to a finished, polished resume — without fighting with formatting."
          className="relative z-0 [&>h2]:mt-0"
        />
        <Link
          to={START_URL}
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-ink px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#1b2a40] lg:self-auto"
        >
          Open the editor
          <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
        <div className="md:col-span-2 lg:col-span-7 lg:flex">
          <DesignCard />
        </div>
        <div className="md:col-span-2 lg:col-span-5 lg:flex">
          <TemplatesCard />
        </div>
        <ImportCard />
        <GrammarCard />
        <div className="md:col-span-2 lg:col-span-4 lg:flex">
          <ExportCard />
        </div>
        <div className="md:col-span-2 lg:col-span-12 lg:flex">
          {/* <StrengthCard /> */}
        </div>
      </div>

      {/* smaller things: a row of small tiles */}
      <div className="mt-5 rounded-3xl border border-line bg-paper p-2 hidden">
        <p className="px-4 pb-2 pt-3 text-[12px] font-semibold uppercase tracking-wider text-ink-soft">Also built in</p>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {ALSO.map(({ icon: Icon, label, text }) => (
            <li
              key={label}
              className="group flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-line transition-shadow duration-300 hover:shadow-[0_14px_30px_-20px_rgba(29,99,224,0.55)] lg:flex-col lg:gap-3.5 lg:p-5"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                <Icon size={17} strokeWidth={2} />
              </span>
              <span>
                <span className="block text-[15px] font-semibold text-ink">{label}</span>
                <span className="mt-0.5 block text-[13px] leading-snug text-ink-soft">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default BentoFeatures;
