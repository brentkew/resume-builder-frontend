import {
  CaseSensitive,
  FileText,
  Heading,
  Image,
  Layers3,
  LayoutTemplate,
  Link2,
  Palette,
  PanelBottom,
  SlidersHorizontal,
  Type,
  UserCircle,
} from "lucide-react";
import { Marker, SectionHead, SectionOpener } from "../../../components/site/ui";

/*
 * Every panel of the editor's Customize menu, grouped the way people think about them.
 * A hairline table instead of 12 floating cards.
 */
const GROUPS = [
  {
    label: "Page",
    items: [
      { icon: FileText, title: "Document", text: "Page size, margins, date format and background." },
      { icon: LayoutTemplate, title: "Templates", text: "Switch the design — your text stays." },
      { icon: Layers3, title: "Layout", text: "One or two columns, header position, column width." },
    ],
  },
  {
    label: "Text",
    items: [
      { icon: CaseSensitive, title: "Font style", text: "Choose a font by category for the whole page." },
      { icon: Type, title: "Font size", text: "Size presets, so your content fits the page." },
      { icon: SlidersHorizontal, title: "Spacing", text: "Spacing presets, from compact to roomy." },
      { icon: Heading, title: "Headings", text: "Style, letter spacing and the line under titles." },
    ],
  },
  {
    label: "You",
    items: [
      { icon: UserCircle, title: "Profile header", text: "Layout, alignment, name size and contact icons." },
      { icon: Image, title: "Photo", text: "Show or hide it; size, shape, border, alignment." },
      { icon: Link2, title: "Links", text: "Link colour, style and separators." },
      { icon: Palette, title: "Colours", text: "Accent presets, two-tone colours or your own." },
      { icon: PanelBottom, title: "Footer", text: "Page numbers, copyright, alignment and position." },
    ],
  },
];

const DesignControls = ({ index = "03", className = "bg-white" }) => (
  <section aria-labelledby="design-controls-heading" className={`py-20 sm:py-24 ${className}`}>
    <div className="container">
      <SectionOpener index={index} label="Design control" icon={SlidersHorizontal} />

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead
            title={
              <span id="design-controls-heading">
                Every detail, <Marker>your call.</Marker>
              </span>
            }
            intro="Twelve settings in the Customize menu. Change one and the page updates as you watch."
            className="relative z-0 [&>h2]:mt-0"
          />
          <p className="mt-6 inline-flex items-center gap-2 rounded-lg border border-line bg-paper px-3 py-2 text-[13px] text-ink-soft">
            <SlidersHorizontal size={15} className="text-brand" />
            Some settings are part of Premium.
          </p>
        </div>

        <div className="space-y-8">
          {GROUPS.map(({ label, items }) => (
            <div key={label}>
              <h3 className="text-[12px] font-semibold uppercase tracking-wider !text-ink-soft">{label}</h3>
              <ul className="mt-3 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                {items.map(({ icon: Icon, title, text }, i) => (
                  <li
                    key={title}
                    className={`group flex gap-3.5 bg-white p-4 transition-colors hover:bg-paper ${items.length % 2 && i === items.length - 1 ? "sm:col-span-2" : ""}`}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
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
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default DesignControls;
