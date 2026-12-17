import { Columns2 } from "lucide-react";
import { Marker, SectionHead, SectionOpener } from "../../../components/site/ui";

/* Page layouts of the editor (Customize → Layout), drawn as small pages. */

const Lines = ({ n = 3 }) => (
  <span className="block space-y-1.5">
    <span className="block h-1.5 w-1/2 rounded-full bg-brand" />
    {Array.from({ length: n }, (_, i) => (
      <span key={i} className={`block h-1 rounded-full bg-ink/15 ${i === n - 1 ? "w-3/4" : "w-full"}`} />
    ))}
  </span>
);

const Header = () => (
  <span className="block rounded-[3px] bg-ink p-2.5">
    <span className="block h-2 w-1/2 rounded-full bg-white" />
    <span className="mt-1.5 block h-1 w-1/3 rounded-full bg-white/50" />
  </span>
);

const Side = () => (
  <span className="block h-full space-y-4 rounded-[3px] bg-brand-soft p-2.5">
    <Lines n={2} />
    <Lines n={3} />
    <Lines n={2} />
  </span>
);

const Main = () => (
  <span className="block space-y-4">
    {[0, 1, 2, 3].map((i) => (
      <Lines key={i} n={4} />
    ))}
  </span>
);

const LAYOUTS = [
  {
    title: "Single column",
    text: "Simple to scan, and the safest choice for applicant systems.",
    page: (
      <>
        <Header />
        <span className="mt-4 block">
          <Main />
        </span>
      </>
    ),
  },
  {
    title: "Double column",
    text: "Fits more on one page. Set the width of each column.",
    page: (
      <>
        <Header />
        <span className="mt-4 grid grid-cols-2 gap-3.5">
          <Main />
          <Main />
        </span>
      </>
    ),
  },
  {
    title: "Side column",
    text: "Skills and languages on one side, your experience on the other.",
    page: (
      <>
        <Header />
        <span className="mt-4 grid grid-cols-[1fr_2fr] gap-3.5">
          <Side />
          <Main />
        </span>
      </>
    ),
  },
  {
    title: "Header on the side",
    text: "Put your name and contact details on top, on the left or on the right.",
    page: (
      <span className="grid h-full grid-cols-[1fr_1.9fr] gap-3.5">
        <span className="block h-full rounded-[3px] bg-ink p-2.5">
          <span className="mx-auto block h-9 w-9 rounded-full bg-white/80" />
          <span className="mt-3 block h-1.5 rounded-full bg-white" />
          <span className="mt-1.5 block h-1 w-2/3 rounded-full bg-white/50" />
          <span className="mt-5 block h-1 rounded-full bg-white/40" />
          <span className="mt-1.5 block h-1 rounded-full bg-white/40" />
        </span>
        <Main />
      </span>
    ),
  },
];

const LayoutOptions = ({ index = "03" }) => (
  <section aria-labelledby="layouts-heading" className="bg-white py-20 sm:py-24">
    <div className="container">
      <SectionOpener index={index} label="Layout" icon={Columns2} />
      <SectionHead
        title={
          <span id="layouts-heading">
            One column or two. <Marker>Change it anytime.</Marker>
          </span>
        }
        intro="Pick a layout for the whole page, then drag sections to where you want them."
        className="relative z-0 mt-10 [&>h2]:mt-0"
      />
      <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
        {LAYOUTS.map(({ title, text, page }) => (
          <li key={title}>
            <div aria-hidden="true" className="overflow-hidden rounded-2xl bg-paper px-5 pt-6 sm:px-8 sm:pt-8">
              <div className="h-[210px] overflow-hidden rounded-t-[4px] bg-white p-3 shadow-[0_18px_40px_-20px_rgba(14,26,43,0.45)] sm:h-[250px]">{page}</div>
            </div>
            <h3 className="mt-5 text-[18px] font-semibold !text-ink">{title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{text}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default LayoutOptions;
