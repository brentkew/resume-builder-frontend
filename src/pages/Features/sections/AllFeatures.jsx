import {
  BarChart3,
  BookOpenText,
  BriefcaseBusiness,
  CaseSensitive,
  Columns2,
  EyeOff,
  FileDown,
  FileUp,
  FolderOpen,
  Gauge,
  GripVertical,
  Heading,
  History,
  Image,
  LayoutTemplate,
  Link2,
  ListChecks,
  Mail,
  MousePointerClick,
  Palette,
  PanelBottom,
  Route,
  ScanSearch,
  SpellCheck,
  SwatchBook,
  Undo2,
  UserRoundSearch,
  WandSparkles,
} from "lucide-react";
import SmartLink from "../../../components/common/SmartLink";
import { Marker, SectionHead, SectionOpener } from "../../../components/site/ui";
import { PRODUCT } from "../../../config/site";
import { LOOKS } from "../../../config/templateCounts";

/*
 * The complete feature list. Only what is built in the app (source:
 * resume-builder-api/docs/MARKETING_FEATURES.md). `isNew` shows the "New" label: remove it after a
 * few months.
 */
const GROUPS = [
  {
    label: "Write and edit",
    items: [
      { icon: MousePointerClick, title: "Live editor", text: "Click any part of the page to edit it." },
      { icon: ListChecks, title: "18 sections", text: "From experience and skills to awards and volunteering." },
      { icon: GripVertical, title: "Drag and drop", text: "Put sections and entries in the order you want." },
      { icon: FileUp, title: "Import your old resume", text: "Upload a PDF or Word file and AI fills in the sections." },
      { icon: Undo2, title: "Undo and redo", text: "Step back or forward, with Ctrl+Z and Ctrl+Y too.", isNew: true },
      { icon: History, title: "Resume history", text: "Preview, name and restore earlier versions.", isNew: true },
      { icon: EyeOff, title: "Hide, don't delete", text: "Leave out an entry or a section and bring it back later." },
      { icon: BookOpenText, title: "Resume examples", text: "Read finished resumes for ideas before you start." },
    ],
  },
  {
    label: "Design",
    items: [
      { icon: LayoutTemplate, title: `${LOOKS.resume} templates`, text: `${PRODUCT.resumeTemplates} designs. Switch and your text stays.`, to: "/templates" },
      { icon: Columns2, title: "Single or double column", text: "Choose the layout, column width and header position." },
      { icon: SwatchBook, title: "Section styles", text: "Timeline, cards, tags, bars and more for each section.", isNew: true },
      { icon: Heading, title: "Headings and icons", text: "Lines, boxes, letter spacing and section icons." },
      { icon: CaseSensitive, title: "Fonts and spacing", text: "40+ fonts, exact sizes, margins and line height." },
      { icon: Palette, title: "Colours", text: "Ready-made colours, two-tone presets or your own." },
      { icon: Image, title: "Photo and header", text: "Photo shape, size and border; name size and alignment." },
      { icon: PanelBottom, title: "Page and footer", text: "A4 or US Letter, date format and page numbers." },
    ],
  },
  {
    label: "Check and improve",
    items: [
      { icon: Gauge, title: "Resume strength", text: "A live score with the next steps." },
      { icon: SpellCheck, title: "Spelling and grammar", text: "Mistakes are underlined on your resume.", isNew: true },
      { icon: ScanSearch, title: "ATS checker", text: "Compare your resume with a real job ad.", to: "/ats-checker" },
      { icon: WandSparkles, title: "Tailor to a job", text: "AI suggestions for one job ad. You choose what to use.", to: "/career-tools" },
      { icon: UserRoundSearch, title: "LinkedIn analyzer", text: "Score your profile and see what to fix first.", to: "/career-tools" },
      { icon: Route, title: "Career Path", text: "Career paths that fit your resume and a 6-week plan.", to: "/career-path", isNew: true },
    ],
  },
  {
    label: "Apply and share",
    items: [
      { icon: Mail, title: "Cover letters", text: "In the same design, with your details filled in.", to: "/cover-letters" },
      { icon: FileDown, title: "PDF and text download", text: "Print-ready PDF, or plain text for online forms." },
      { icon: Link2, title: "Share a link", text: "Send your resume as a web page. Switch it off anytime." },
      { icon: BarChart3, title: "Link stats", text: "See views, downloads and where visitors came from.", isNew: true },
      { icon: BriefcaseBusiness, title: "Job tracker", text: "Saved, applied, interview, offer: all in one list.", to: "/career-tools" },
      { icon: FolderOpen, title: "Documents", text: "All your resumes and letters. Search, pin and rename." },
    ],
  },
];

const Item = ({ icon: Icon, title, text, isNew, to }) => {
  const content = (
    <>
      <Icon size={20} className="mt-0.5 shrink-0 text-brand" />
      <span>
        <span className="flex flex-wrap items-center gap-2 text-[16px] font-semibold text-ink">
          <span className={to ? "underline decoration-line decoration-2 underline-offset-4 transition-colors group-hover:decoration-brand" : ""}>{title}</span>
          {isNew && <span className="rounded-full bg-marker px-2 py-0.5 text-[11px] font-bold text-ink">New</span>}
        </span>
        <span className="mt-1 block text-[15px] leading-relaxed text-ink-soft">{text}</span>
      </span>
    </>
  );

  return to ? (
    <SmartLink to={to} className="group flex gap-3.5">
      {content}
    </SmartLink>
  ) : (
    <span className="flex gap-3.5">{content}</span>
  );
};

const AllFeatures = ({ index = "05" }) => (
  <section aria-labelledby="all-features-heading" className="bg-white py-20 sm:py-24">
    <div className="container">
      <SectionOpener index={index} label="Full list" icon={ListChecks} />
      <SectionHead
        title={
          <span id="all-features-heading">
            Everything <Marker>you can do.</Marker>
          </span>
        }
        intro="Start free with the editor. Some designs and tools are part of Premium."
        className="relative z-0 mt-10 [&>h2]:mt-0"
      />
      <div className="mt-12">
        {GROUPS.map(({ label, items }) => (
          <div key={label} className="grid gap-x-10 gap-y-7 border-t border-line py-10 lg:grid-cols-[200px_minmax(0,1fr)]">
            <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] !text-ink">{label}</h3>
            <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((item) => (
                <li key={item.title}>
                  <Item {...item} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AllFeatures;
