import { Columns2, EyeOff, GripVertical, Image, Pin, Redo2, SpellCheck, Type, Undo2, WandSparkles } from "lucide-react";
import { Marker, SectionHead, SectionOpener, TextLink } from "../../../components/site/ui";
import { CheckRow, Score } from "../../Features/sections/QualityChecks";

/*
 * Home: the editor features that have no section of their own (strength, history, undo, link stats),
 * plus a short list that leads to the Features page. Names, dates and numbers are examples.
 */

const VERSIONS = [
  { name: "Before the interview", date: "Today, 14:20", pinned: true },
  { name: "Shorter summary", date: "Yesterday, 18:05" },
  { name: "First version", date: "3 December" },
];

const VIEWS = [
  ["Mon", 30],
  ["Tue", 55],
  ["Wed", 40],
  ["Thu", 90],
  ["Fri", 70],
];

const key = "rounded-md border border-white/20 bg-white/10 px-2 py-1 text-[12px] font-semibold text-white";

const CARDS = [
  {
    title: "Resume strength",
    text: "A live score shows how complete your resume is and what to add next.",
    visual: (
      <>
        <Score value={84} label="Resume strength" />
        <CheckRow ok>Summary added</CheckRow>
        <CheckRow>Add two more skills</CheckRow>
      </>
    ),
  },
  {
    title: "Resume history",
    text: "Look at earlier versions, give them a name and restore the one you want.",
    visual: VERSIONS.map(({ name, date, pinned }, i) => (
      <span key={name} className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2 ${i === 0 ? "bg-brand" : "bg-white/[0.07]"}`}>
        <span className="min-w-0">
          <span className="block truncate text-[13px] font-semibold text-white">{name}</span>
          <span className={`block text-[12px] ${i === 0 ? "text-white/85" : "text-white/65"}`}>{date}</span>
        </span>
        {pinned && <Pin size={14} className="shrink-0 text-white" />}
      </span>
    )),
  },
  {
    title: "Undo and redo",
    text: "Try a new colour, font or layout. One step back if you don't like it.",
    visual: (
      <>
        <span className="flex items-center gap-3 rounded-lg bg-brand px-3 py-2.5 text-[14px] font-semibold text-white">
          <Undo2 size={17} /> Undo
          <span className="ml-auto flex gap-1">
            <span className={key}>Ctrl</span>
            <span className={key}>Z</span>
          </span>
        </span>
        <span className="flex items-center gap-3 rounded-lg bg-white/[0.07] px-3 py-2.5 text-[14px] font-semibold text-white">
          <Redo2 size={17} /> Redo
          <span className="ml-auto flex gap-1">
            <span className={key}>Ctrl</span>
            <span className={key}>Y</span>
          </span>
        </span>
      </>
    ),
  },
  {
    title: "Share link with stats",
    text: "Send your resume as a link. See the views, the downloads and where visitors came from.",
    visual: (
      <>
        <span className="flex items-baseline justify-between text-[13px] text-white/70">
          <span>
            <span className="mr-1.5 font-display text-[28px] font-semibold text-white">38</span>views
          </span>
          <span>6 downloads</span>
        </span>
        <span className="flex gap-2">
          {VIEWS.map(([day, value]) => (
            <span key={day} className="flex-1 text-center text-[11px] text-white/65">
              <span className="flex h-[72px] items-end">
                <span className={`block w-full rounded-t-[4px] ${value === 90 ? "bg-[#8db4ff]" : "bg-white/20"}`} style={{ height: `${value}%` }} />
              </span>
              <span className="mt-1.5 block">{day}</span>
            </span>
          ))}
        </span>
      </>
    ),
  },
];

const MORE = [
  { icon: GripVertical, label: "Drag and drop sections" },
  { icon: Columns2, label: "One or two columns" },
  { icon: SpellCheck, label: "Spelling and grammar" },
  { icon: WandSparkles, label: "Tailor to a job" },
  { icon: Type, label: "40+ fonts" },
  { icon: Image, label: "Photo styles" },
  { icon: EyeOff, label: "Hide without deleting" },
];

const EverydayDetails = ({ index = "06" }) => (
  <section aria-labelledby="details-heading" className="bg-white p-3 sm:p-5">
    <div className="rounded-[32px] bg-ink py-20 sm:rounded-[40px] sm:py-24">
      <div className="container">
        <SectionOpener dark index={index} label="Everyday details" icon={WandSparkles} />
        <SectionHead
          dark
          title={
            <span id="details-heading">
              The details that <Marker>save you hours.</Marker>
            </span>
          }
          intro="Change anything without worry. You can always see what is missing and go back a step."
          className="relative z-0 mt-10 [&>h2]:mt-0"
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {CARDS.map(({ title, text, visual }) => (
            <li key={title} className="flex flex-col rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10">
              <div className="flex min-h-[200px] flex-col justify-center gap-2.5 border-b border-white/10 pb-6">{visual}</div>
              <h3 className="mt-6 text-[18px] font-semibold !text-white">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/70">{text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {MORE.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-[14px] text-white/80">
                <Icon size={16} className="shrink-0 text-[#8db4ff]" />
                {label}
              </li>
            ))}
          </ul>
          <TextLink dark to="/features" className="shrink-0">
            See all features
          </TextLink>
        </div>
        <p className="mt-6 text-[13px] text-white/60">Example names and numbers.</p>
      </div>
    </div>
  </section>
);

export default EverydayDetails;
