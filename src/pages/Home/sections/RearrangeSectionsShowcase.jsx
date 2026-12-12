import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  Columns2,
  Crown,
  GripVertical,
  Maximize2,
  MoveVertical,
  RotateCcw,
  Shapes,
} from "lucide-react";
import Link from "../../../components/common/SmartLink";
import { SectionHead, SectionOpener } from "../../../components/site/ui";
import { Lightbox } from "./ASTCheckerShowCase/shared";

import editorScreen from "../../../assets/images/resume-builder-re-arrange-screen.png";

/*
 * Rearrange sections (Premium): a small working demo. Drag a section (or use the arrow buttons)
 * to change its order or move it between the main column and the sidebar — the mini resume
 * next to it follows. The real editor screenshot opens from the "See it in the editor" button.
 */

/* lines: "t" = a title line (darker), the rest are text lines */
const SECTIONS = {
  experience: { label: "Experience", lines: ["t58%", "96%", "88%", "92%", "70%", "t52%", "94%", "86%", "64%"] },
  projects: { label: "Projects", lines: ["t46%", "92%", "78%", "t40%", "88%", "60%"] },
  education: { label: "Education", lines: ["t62%", "48%", "t54%", "40%"] },
  skills: { label: "Skills", chips: ["CRM", "Forecasting", "B2B", "Negotiation", "Salesforce"] },
  languages: { label: "Languages", lines: ["t50%", "70%", "t44%", "62%"] },
  certificates: { label: "Certificates", lines: ["t80%", "50%", "t72%", "44%"] },
};

const START = {
  main: ["experience", "projects", "education"],
  side: ["skills", "languages", "certificates"],
};

const COLUMN_NAMES = { main: "Main column", side: "Sidebar" };

/* ---------- mini resume ---------- */

const MiniSection = ({ id, highlight, compact }) => {
  const section = SECTIONS[id];
  return (
    <div
      className={`rounded-md px-1.5 py-2 transition-colors duration-500 ${highlight ? "bg-marker/40" : ""}`}
    >
      <p className="text-[clamp(7px,0.75vw,9px)] font-bold uppercase tracking-[0.12em] text-brand">{section.label}</p>
      <div className="mt-1.5 h-px bg-line" />
      {section.chips ? (
        <div className="mt-1.5 flex flex-wrap gap-1">
          {section.chips.slice(0, compact ? 5 : 4).map((chip) => (
            <span key={chip} className="rounded bg-brand-soft px-1 py-px text-[clamp(6px,0.6vw,8px)] font-semibold text-brand-dark">
              {chip}
            </span>
          ))}
        </div>
      ) : (
        <div className="mt-2 space-y-[4px]">
          {section.lines.map((line, i) => {
            const title = line.startsWith("t");
            return (
              <div
                key={i}
                className={`rounded-full ${title ? "h-[4px] bg-ink/30" : "h-[3px] bg-ink/10"} ${title && i ? "!mt-[8px]" : ""}`}
                style={{ width: title ? line.slice(1) : line }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

const MiniResume = ({ layout, highlight }) => (
  <div aria-hidden="true" className="mx-auto aspect-[210/297] w-full max-w-[230px] overflow-hidden sm:max-w-[300px] lg:max-w-[360px] rounded-[4px] bg-white shadow-[0_30px_60px_-30px_rgba(14,26,43,0.5)] ring-1 ring-ink/5">
    <div className="bg-ink px-[7%] py-[6%]">
      <p className="font-display text-[clamp(11px,1.3vw,16px)] font-semibold text-white">Michelle Smith</p>
      <p className="text-[clamp(7px,0.75vw,9px)] text-white/70">Key Account Manager</p>
    </div>
    <div className="grid h-full grid-cols-[1.75fr_1fr]">
      <div className="space-y-1 p-[5%]">
        {layout.main.map((id) => (
          <MiniSection key={id} id={id} highlight={highlight === id} />
        ))}
      </div>
      <div className="space-y-1 bg-paper p-[6%]">
        {layout.side.map((id) => (
          <MiniSection key={id} id={id} highlight={highlight === id} compact />
        ))}
      </div>
    </div>
  </div>
);

/* ---------- controls ---------- */

const IconButton = ({ label, onClick, disabled, children }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    aria-label={label}
    title={label}
    className="flex h-7 w-7 items-center justify-center rounded-md text-ink-soft transition-colors hover:bg-paper hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:pointer-events-none disabled:opacity-30"
  >
    {children}
  </button>
);

const Column = ({ column, ids, highlight, dragging, onMove, onSwap, onDragStart, onDrop }) => {
  const [over, setOver] = useState(null); // index the dragged item would land on

  const drop = (event, index) => {
    event.preventDefault();
    event.stopPropagation();
    setOver(null);
    onDrop(column, index);
  };

  return (
    <div>
      <p className="flex items-center justify-between text-[12px] font-semibold uppercase tracking-wider text-ink-soft">
        {COLUMN_NAMES[column]}
        <span className="font-normal normal-case tracking-normal">{ids.length} sections</span>
      </p>
      <ul
        onDragOver={(e) => {
          e.preventDefault();
          if (over === null) setOver(ids.length);
        }}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOver(null);
        }}
        onDrop={(e) => drop(e, ids.length)}
        className={`mt-2.5 min-h-[56px] space-y-2 rounded-2xl border border-dashed p-2 transition-colors ${
          dragging ? "border-brand/40 bg-brand-soft/40" : "border-transparent"
        }`}
      >
        {ids.map((id, index) => (
          <li
            key={id}
            draggable
            onDragStart={(e) => {
              e.dataTransfer.effectAllowed = "move";
              e.dataTransfer.setData("text/plain", id);
              onDragStart(id);
            }}
            onDragEnd={() => onDragStart(null)}
            onDragOver={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setOver(index);
            }}
            onDrop={(e) => drop(e, index)}
            className={`group relative flex cursor-grab items-center gap-2 rounded-xl border bg-white py-1.5 pl-2 pr-1.5 transition-all active:cursor-grabbing ${
              highlight === id ? "border-brand shadow-[0_8px_20px_-12px_rgba(29,99,224,0.6)]" : "border-line hover:border-ink/20"
            } ${dragging === id ? "opacity-40" : ""}`}
          >
            {over === index && dragging && dragging !== id && (
              <span aria-hidden="true" className="absolute -top-[6px] left-2 right-2 h-[3px] rounded-full bg-brand" />
            )}
            <GripVertical size={16} className="shrink-0 text-ink-soft/50 group-hover:text-ink-soft" />
            <span className="flex-1 text-[14px] font-semibold text-ink">{SECTIONS[id].label}</span>
            <IconButton label={`Move ${SECTIONS[id].label} up`} onClick={() => onMove(column, index, -1)} disabled={index === 0}>
              <ArrowUp size={15} />
            </IconButton>
            <IconButton label={`Move ${SECTIONS[id].label} down`} onClick={() => onMove(column, index, 1)} disabled={index === ids.length - 1}>
              <ArrowDown size={15} />
            </IconButton>
            <IconButton
              label={`Move ${SECTIONS[id].label} to the ${column === "main" ? "sidebar" : "main column"}`}
              onClick={() => onSwap(column, index)}
            >
              <ArrowLeftRight size={15} />
            </IconButton>
          </li>
        ))}
        {over === ids.length && dragging && <li aria-hidden="true" className="h-[3px] rounded-full bg-brand" />}
      </ul>
    </div>
  );
};

/* ---------- section ---------- */

const POINTS = [
  { icon: MoveVertical, title: "Any order", text: "Lead with what matters most for this job." },
  { icon: Columns2, title: "Main or sidebar", text: "Move supported sections between columns." },
  { icon: Shapes, title: "Your structure", text: "Shape the page around the job you want." },
];

const RearrangeSectionsShowcase = ({ index = "06" }) => {
  const [layout, setLayout] = useState(START);
  const [highlight, setHighlight] = useState(null);
  const [dragging, setDragging] = useState(null);
  const [zoomed, setZoomed] = useState(false);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const flash = (id) => {
    setHighlight(id);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setHighlight(null), 1400);
  };

  const move = (column, index, step) => {
    const ids = [...layout[column]];
    const [id] = ids.splice(index, 1);
    ids.splice(index + step, 0, id);
    setLayout({ ...layout, [column]: ids });
    flash(id);
  };

  const swap = (column, index) => {
    const other = column === "main" ? "side" : "main";
    const id = layout[column][index];
    setLayout({ [column]: layout[column].filter((x) => x !== id), [other]: [...layout[other], id] });
    flash(id);
  };

  const dropInto = (column, index) => {
    const id = dragging;
    if (!id) return;
    const from = layout.main.includes(id) ? "main" : "side";
    const next = { main: [...layout.main], side: [...layout.side] };
    const oldIndex = next[from].indexOf(id);
    next[from].splice(oldIndex, 1);
    const target = from === column && oldIndex < index ? index - 1 : index;
    next[column].splice(target, 0, id);
    setLayout(next);
    setDragging(null);
    flash(id);
  };

  const changed = layout.main.join() !== START.main.join() || layout.side.join() !== START.side.join();

  return (
    <section aria-labelledby="rearrange-heading" className="bg-paper py-20 sm:py-24">
      <div className="container">
        <SectionOpener index={index} label="Your layout" icon={Columns2} />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-marker px-3 py-1 text-[12px] font-bold text-ink">
              <Crown size={13} />
              Premium
            </span>
            <SectionHead
              title={
                <span id="rearrange-heading">
                  Put every section{" "}
                  <span className="relative inline-block">
                    <span aria-hidden="true" className="absolute -left-1 -right-1.5 bottom-[0.06em] -z-10 h-[0.32em] -rotate-1 rounded-[3px] bg-marker/90" />
                    where it belongs.
                  </span>
                </span>
              }
              intro="Applying for a technical role? Lead with projects. Changing careers? Put skills first. Try it below — drag a section or use the arrows."
              className="relative z-0 mt-5 [&>h2]:mt-0"
            />
          </div>
          <Link
            to="/pricing"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-ink px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#1b2a40] lg:self-auto"
          >
            See Premium plans
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* demo */}
        <div className="mt-12 grid gap-3 rounded-[28px] border border-line bg-white p-3 shadow-[0_30px_70px_-50px_rgba(14,26,43,0.45)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-6">
          <div className="p-3 sm:p-5 lg:py-7 lg:pl-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[15px] font-semibold text-ink">Sections</p>
              <button
                type="button"
                onClick={() => setLayout(START)}
                disabled={!changed}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand transition-opacity hover:text-brand-dark disabled:opacity-0"
              >
                <RotateCcw size={14} />
                Reset
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {["main", "side"].map((column) => (
                <Column
                  key={column}
                  column={column}
                  ids={layout[column]}
                  highlight={highlight}
                  dragging={dragging}
                  onMove={move}
                  onSwap={swap}
                  onDragStart={setDragging}
                  onDrop={dropInto}
                />
              ))}
            </div>

            <div className="mt-6 border-t border-line pt-5">
              <button
                type="button"
                onClick={() => setZoomed(true)}
                className="group inline-flex items-center gap-2 text-[14px] font-semibold text-ink hover:text-brand"
              >
                <Maximize2 size={15} />
                See it in the real editor
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          {/* on phones the preview comes first, so a tap on the controls below shows its result */}
          <div className="relative order-first flex items-center justify-center overflow-hidden rounded-[22px] bg-paper-deep px-[8%] py-8 lg:order-none lg:py-10">
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgba(14,26,43,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(14,26,43,0.05)_1px,transparent_1px)] [background-size:28px_28px]" />
            <div className="relative w-full">
              <MiniResume layout={layout} highlight={highlight} />
              <p className="mt-4 text-center text-[12px] text-ink-soft" aria-live="polite">
                {highlight ? `${SECTIONS[highlight].label} moved` : "Live preview"}
              </p>
            </div>
          </div>
        </div>

        <ul className="mt-8 grid gap-6 sm:grid-cols-3">
          {POINTS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-brand ring-1 ring-line">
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

      {zoomed && (
        <Lightbox
          src={editorScreen}
          alt="The ResumePilot editor with the rearrange sections panel"
          caption="Rearranging sections in the editor"
          onClose={() => setZoomed(false)}
        />
      )}
    </section>
  );
};

export default RearrangeSectionsShowcase;
