import {
  ArrowRight,
  CloudCheck,
  FileDown,
  FileUp,
  GripVertical,
  History,
  Link2,
  ShieldCheck,
  SpellCheck,
  Undo2,
  Wrench,
} from "lucide-react";
import Link from "../../../components/common/SmartLink";
import { SectionHead, SectionOpener } from "../../../components/site/ui";
import { START_URL } from "../../../config/site";

/*
 * The everyday details of the editor, grouped by what they do for you — a scannable checklist on a
 * navy panel (with white around it), so it reads differently from the builder's cards and tiles.
 * `index` is the chapter number; the Features page can pass its own.
 */

const GROUPS = [
  {
    label: "Keeps your work safe",
    items: [
      { icon: CloudCheck, title: "Auto-save", text: "Every edit is saved as you type, on any device you sign in from." },
      { icon: History, title: "Version history", text: "Go back to any earlier version of your resume and restore it." },
      { icon: Undo2, title: "Undo & redo", text: "Try a change without worry. Ctrl+Z takes it back." },
    ],
  },
  {
    label: "Saves you typing",
    items: [
      { icon: FileUp, title: "Import your old resume", text: "Upload a PDF and AI fills in your sections." },
      { icon: GripVertical, title: "Drag & drop sections", text: "Reorder sections and move them between columns." },
    ],
  },
  {
    label: "Catches mistakes",
    items: [{ icon: SpellCheck, title: "Spelling & grammar", text: "Mistakes are underlined on your resume, with one-click fixes." }],
  },
  {
    label: "Gets it out the door",
    items: [
      { icon: FileDown, title: "PDF & text download", text: "Print-ready PDF in A4 or US Letter, plus plain text for forms." },
      { icon: Link2, title: "Share a live link", text: "Send recruiters a web link — no attachment needed." },
    ],
  },
];

const WorkflowFeatures = ({ index = "05" }) => (
  <section id="workflow" aria-labelledby="workflow-heading" className="scroll-mt-24 bg-white p-3 sm:p-5">
    <div className="relative overflow-hidden rounded-[32px] bg-ink py-20 sm:rounded-[40px] sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_right,black,transparent_60%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-40 h-[28rem] w-[28rem] rounded-full border-[70px] border-brand/20" />

      <div className="container relative">
        <SectionOpener dark index={index} label="Everyday details" icon={Wrench} />

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          {/* left: heading */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead
              dark
              title={
                <span id="workflow-heading">
                  The details that{" "}
                  <span className="relative isolate inline-block">
                    <span aria-hidden="true" className="absolute -left-1 -right-1.5 bottom-[0.06em] -z-10 h-[0.32em] -rotate-1 rounded-[3px] bg-marker/80" />
                    <span className="relative">save you hours.</span>
                  </span>
                </span>
              }
              intro="An editor that keeps your work safe, catches your mistakes and gets your resume where it needs to go."
              className="[&>h2]:mt-0"
            />

            <div className="mt-8 flex items-center gap-3 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                <ShieldCheck size={19} />
              </span>
              <p className="text-[14px] leading-snug text-white/75">
                <span className="font-semibold text-white">Nothing gets lost.</span> Close the tab and pick up right where
                you left off.
              </p>
            </div>

            <Link
              to={START_URL}
              className="group mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-[15px] font-semibold text-ink transition-colors hover:bg-paper"
            >
              Open the editor
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* right: grouped checklist */}
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {GROUPS.map(({ label, items }) => (
              <div key={label}>
                <h3 className="text-[12px] font-semibold uppercase tracking-wider !text-[#8db4ff]">{label}</h3>
                <ul className="mt-3 border-t border-white/10">
                  {items.map(({ icon: Icon, title, text }) => (
                    <li key={title} className="group flex gap-3.5 border-b border-white/10 py-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.07] text-white ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-brand group-hover:ring-brand">
                        <Icon size={17} />
                      </span>
                      <span>
                        <span className="block text-[15px] font-semibold text-white">{title}</span>
                        <span className="mt-0.5 block text-[14px] leading-relaxed text-white/60">{text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default WorkflowFeatures;
