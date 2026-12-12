import { useState } from "react";
import { ArrowRight, Columns2, LayoutGrid, Maximize2, PanelLeft, PanelRight, PanelTop, Rows3 } from "lucide-react";
import Link from "../../../components/common/SmartLink";
import { SectionHead, SectionOpener } from "../../../components/site/ui";
import { START_URL } from "../../../config/site";
import { Lightbox } from "./ASTCheckerShowCase/shared";

import oneColumnPanel from "../../../assets/images/layout_customization.png";
import twoColumnPanel from "../../../assets/images/layout_customization2.png";

/*
 * Layout: the real options from the editor's Layout panel — columns, header position and
 * column width — as a small working demo with a live mini resume. The matching screenshot of
 * the real panel opens from "See the real Layout panel".
 */

const HEADER_OPTIONS = [
  { id: "top", label: "Top", icon: PanelTop },
  { id: "left", label: "Left", icon: PanelLeft },
  { id: "right", label: "Right", icon: PanelRight },
];

/* ---------- mini resume ---------- */

const Bars = ({ widths, title }) => (
  <div className="space-y-[4px]">
    {title && <div className="h-[4px] rounded-full bg-ink/30" style={{ width: title }} />}
    {widths.map((w, i) => (
      <div key={i} className="h-[3px] rounded-full bg-ink/10" style={{ width: w }} />
    ))}
  </div>
);

const Block = ({ label, children }) => (
  <div>
    <p className="text-[clamp(6.5px,0.7vw,8.5px)] font-bold uppercase tracking-[0.12em] text-brand">{label}</p>
    <div className="mb-2 mt-1 h-px bg-line" />
    {children}
  </div>
);

const Chips = ({ items }) => (
  <div className="flex flex-wrap gap-1">
    {items.map((item) => (
      <span key={item} className="rounded bg-brand-soft px-1 py-px text-[clamp(6px,0.6vw,8px)] font-semibold text-brand-dark">
        {item}
      </span>
    ))}
  </div>
);

const Header = ({ compact }) => (
  <div className={`bg-ink text-white ${compact ? "rounded-md px-[9%] py-[10%]" : "px-[7%] py-[5.5%]"}`}>
    <div className={`flex items-center gap-2 ${compact ? "flex-col items-start" : ""}`}>
      <span className="h-[clamp(18px,2.4vw,30px)] w-[clamp(18px,2.4vw,30px)] shrink-0 rounded-full bg-white/20 ring-2 ring-white/30" />
      <span>
        <span className="block font-display text-[clamp(9.5px,1.15vw,14px)] font-semibold leading-tight">Michelle Smith</span>
        <span className="block text-[clamp(6.5px,0.7vw,8.5px)] text-white/70">Key Account Manager</span>
      </span>
    </div>
  </div>
);

const Summary = () => (
  <Block label="Summary">
    <Bars widths={["96%", "90%", "70%"]} />
  </Block>
);

const MainContent = ({ withSummary = true }) => (
  <>
    {withSummary && <Summary />}
    <Block label="Experience">
      <div className="space-y-2">
        <Bars title="58%" widths={["95%", "88%", "92%", "64%"]} />
        <Bars title="50%" widths={["93%", "84%", "58%"]} />
      </div>
    </Block>
    <Block label="Projects">
      <Bars title="46%" widths={["90%", "72%"]} />
    </Block>
    <Block label="Education">
      <Bars title="62%" widths={["44%"]} />
    </Block>
  </>
);

const SideContent = () => (
  <>
    <Block label="Contact">
      <Bars widths={["90%", "76%", "84%"]} />
    </Block>
    <Block label="Skills">
      <Chips items={["CRM", "Forecasting", "B2B", "Negotiation"]} />
    </Block>
    <Block label="Languages">
      <Bars widths={["70%", "58%"]} />
    </Block>
    <Block label="Certificates">
      <Bars widths={["88%", "54%", "80%"]} />
    </Block>
  </>
);

const MiniResume = ({ columns, header, width, summary }) => {
  const two = columns === 2;
  const sideFirst = two && header === "left"; // header (and sidebar) sit in the left column
  const mainWidth = width;

  return (
    <div
      aria-hidden="true"
      className="mx-auto aspect-[210/297] w-full max-w-[230px] overflow-hidden rounded-[4px] bg-white shadow-[0_30px_60px_-30px_rgba(14,26,43,0.5)] ring-1 ring-ink/5 sm:max-w-[300px] lg:max-w-[360px]"
    >
      {(!two || header === "top") && <Header />}
      {two && summary === "top" && (
        <div className="border-b border-line px-[6%] pt-[4%]">
          <Summary />
        </div>
      )}

      {!two ? (
        <div className="space-y-2.5 p-[6%]">
          <MainContent />
          <Block label="Skills">
            <Chips items={["CRM", "Forecasting", "B2B", "Negotiation", "Salesforce"]} />
          </Block>
        </div>
      ) : (
        <div
          className="grid h-full transition-[grid-template-columns] duration-500"
          style={{
            gridTemplateColumns: sideFirst ? `${100 - mainWidth}fr ${mainWidth}fr` : `${mainWidth}fr ${100 - mainWidth}fr`,
          }}
        >
          <div className={`space-y-2.5 p-[6%] ${sideFirst ? "order-2" : ""}`}>
            <MainContent withSummary={summary !== "top"} />
          </div>
          <div className={`space-y-2.5 bg-paper p-[7%] ${sideFirst ? "order-1" : ""}`}>
            {header !== "top" && <Header compact />}
            <SideContent />
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------- controls ---------- */

const Segmented = ({ label, options, value, onChange }) => (
  <div>
    <p className="text-[13px] font-semibold text-ink">{label}</p>
    <div role="radiogroup" aria-label={label} className="mt-2.5 grid grid-flow-col auto-cols-fr gap-1 rounded-xl bg-paper p-1">
      {options.map(({ id, label: optionLabel, icon: Icon }) => {
        const selected = value === id;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(id)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[13px] font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
              selected ? "bg-white text-ink shadow-[0_2px_8px_-2px_rgba(14,26,43,0.2)]" : "text-ink-soft hover:text-ink"
            }`}
          >
            <Icon size={15} className={selected ? "text-brand" : ""} />
            {optionLabel}
          </button>
        );
      })}
    </div>
  </div>
);

const LayoutCustomization = ({ index = "07" }) => {
  const [columns, setColumns] = useState(2);
  const [header, setHeader] = useState("top");
  const [width, setWidth] = useState(65);
  const [summary, setSummary] = useState("column");
  const [zoomed, setZoomed] = useState(false);
  const two = columns === 2;

  return (
    <section aria-labelledby="layout-heading" className="bg-white py-20 sm:py-24">
      <div className="container">
        <SectionOpener index={index} label="Layout" icon={LayoutGrid} />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHead
            title={
              <span id="layout-heading">
                One column or two.{" "}
                <span className="relative inline-block">
                  <span aria-hidden="true" className="absolute -left-1 -right-1.5 bottom-[0.06em] -z-10 h-[0.32em] -rotate-1 rounded-[3px] bg-marker/90" />
                  Your call.
                </span>
              </span>
            }
            intro="Set the columns, where your name sits and how wide each column is. Your content stays put — only the page around it changes."
            className="relative z-0 [&>h2]:mt-0"
          />
          <Link
            to={START_URL}
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-ink px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#1b2a40] lg:self-auto"
          >
            Customize your resume
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* demo: preview left, controls right (mirrors the rearrange section above) */}
        <div className="mt-12 grid gap-3 rounded-[28px] border border-line bg-paper/60 p-3 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-6">
          <div className="relative flex items-center justify-center overflow-hidden rounded-[22px] bg-paper-deep px-[8%] py-8 lg:py-10">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgba(14,26,43,0.09)_1px,transparent_1px)] [background-size:18px_18px]" />
            <div className="relative w-full">
              <MiniResume columns={columns} header={header} width={width} summary={summary} />
              <p className="mt-4 text-center text-[12px] text-ink-soft" aria-live="polite">
                {two ? `Two columns · header ${header} · ${width}/${100 - width}` : "One column"}
              </p>
            </div>
          </div>

          <div className="flex flex-col rounded-[22px] bg-white p-5 sm:p-7">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-ink-soft">Layout panel</p>

            <div className="mt-5 space-y-6">
              <Segmented
                label="Columns"
                value={columns}
                onChange={setColumns}
                options={[
                  { id: 1, label: "One column", icon: Rows3 },
                  { id: 2, label: "Two columns", icon: Columns2 },
                ]}
              />

              <div className={`space-y-6 transition-opacity duration-300 ${two ? "" : "pointer-events-none opacity-40"}`} aria-disabled={!two}>
                <Segmented label="Header position" value={header} onChange={setHeader} options={HEADER_OPTIONS} />

                <div>
                  <div className="flex items-baseline justify-between">
                    <label htmlFor="layout-width" className="text-[13px] font-semibold text-ink">
                      Column width
                    </label>
                    <span className="text-[13px] tabular-nums text-ink-soft">
                      Main {width}% · Side {100 - width}%
                    </span>
                  </div>
                  <input
                    id="layout-width"
                    type="range"
                    min={55}
                    max={75}
                    step={5}
                    value={width}
                    disabled={!two}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="mt-3 w-full cursor-pointer accent-[#1d63e0]"
                  />
                </div>
                <Segmented
                  label="Summary position"
                  value={summary}
                  onChange={setSummary}
                  options={[
                    { id: "column", label: "In column", icon: Columns2 },
                    { id: "top", label: "Below header", icon: PanelTop },
                  ]}
                />
                {!two && <p className="-mt-3 text-[12px] text-ink-soft">These options apply to two columns.</p>}
              </div>
            </div>

            <div className="mt-8 border-t border-line pt-5 lg:mt-auto">
              <button
                type="button"
                onClick={() => setZoomed(true)}
                className="group inline-flex items-center gap-2 text-[14px] font-semibold text-ink hover:text-brand"
              >
                <Maximize2 size={15} />
                See the real Layout panel
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>

        <p className="mt-5 text-[12px] text-ink-soft">
          In the editor you can also drag sections between the columns.
        </p>
      </div>

      {zoomed && (
        <Lightbox
          src={two ? twoColumnPanel : oneColumnPanel}
          alt={`The editor's Layout panel set to ${two ? "two columns" : "one column"}`}
          caption={two ? "Layout panel — two columns" : "Layout panel — one column"}
          onClose={() => setZoomed(false)}
        />
      )}
    </section>
  );
};

export default LayoutCustomization;
