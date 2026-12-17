import { Columns2, Eye, MoveVertical, Trash2 } from "lucide-react";
import { Marker, SectionHead, SectionOpener } from "../../../components/site/ui";

import windowScreen from "../../../assets/images/rearrange-window.webp";
import sectionsScreen from "../../../assets/images/rearrange-sections-phone.webp";
import previewScreen from "../../../assets/images/rearrange-preview-phone.webp";

/*
 * Rearrange sections: the app's real Rearrange window (example resume). On the home and features
 * pages. Phones get two close-ups of the same screenshot, because the whole window is too small
 * to read there. When the window changes in the app, replace all three images.
 */

const POINTS = [
  { icon: MoveVertical, title: "Any order", text: "Drag a section, or move it with the arrows." },
  { icon: Columns2, title: "Between columns", text: "On two-column designs, send a section to the other side." },
  { icon: Eye, title: "See it first", text: "The preview shows the whole page before you save." },
  { icon: Trash2, title: "Only what you need", text: "Remove a section and undo it if you change your mind." },
];

const frame = "block h-auto w-full rounded-xl border border-line bg-white shadow-[0_24px_60px_-34px_rgba(14,26,43,0.5)]";

const RearrangeSections = ({ index = "03" }) => (
  <section id="rearrange" aria-labelledby="rearrange-heading" className="scroll-mt-24 border-t border-line bg-white py-20 sm:py-24">
    <div className="container">
      <SectionOpener index={index} label="Section order" icon={Columns2} />
      <SectionHead
        title={
          <span id="rearrange-heading">
            Put your best section <Marker>first.</Marker>
          </span>
        }
        intro="Applying for a technical role? Lead with projects. Changing careers? Start with skills. Move any section and watch the page change."
        className="relative z-0 mt-10 [&>h2]:mt-0"
      />

      {/* tablet and up: the whole window */}
      <div className="mt-12 hidden rounded-3xl border border-line bg-paper-deep/60 p-5 sm:block lg:p-10">
        <img
          src={windowScreen}
          width={2400}
          height={1492}
          loading="lazy"
          decoding="async"
          alt="The Rearrange Sections window: sections in two columns on the left, a live preview of the resume on the right"
          className="block h-auto w-full rounded-[1.35%/2.1%] shadow-[0_30px_70px_-36px_rgba(14,26,43,0.55)]"
        />
      </div>

      {/* phones: two readable close-ups */}
      <div className="mt-10 space-y-4 rounded-3xl border border-line bg-paper-deep/60 p-4 sm:hidden">
        <img src={sectionsScreen} width={1004} height={870} loading="lazy" decoding="async" alt="Sections of a resume with arrows to move them" className={frame} />
        <img src={previewScreen} width={716} height={1160} loading="lazy" decoding="async" alt="Live preview of the resume with the chosen section highlighted" className={frame} />
      </div>

      <ul className="mt-10 grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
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
    </div>
  </section>
);

export default RearrangeSections;
