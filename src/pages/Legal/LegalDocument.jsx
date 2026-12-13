import { isValidElement, useEffect, useMemo, useState } from "react";
import { CalendarDays, Check, ChevronDown, ChevronRight, Clock, Info, Mail, Printer, Scale } from "lucide-react";

import SmartLink from "../../components/common/SmartLink";
import usePageTitle from "../../components/common/usePageTitle";
import { APP_LINKS } from "../../config/site";
import { useLegal } from "../../config/legal";

/**
 * Legal text page in the website's look: hero, "the short version" cards, sticky "On this page"
 * with the current section highlighted, numbered sections and a contact card.
 * Same content model as the app's legal pages (resume-builder-admin/src/pages/legal):
 *
 *   highlights: [{ icon, title, text }]
 *   sections:   [{ id, title, body: [block, …] }] — block is one of:
 *     "paragraph" or <>JSX with links</>
 *     { list: ["item" | <>JSX</>, …] }
 *     { note: "highlighted callout" }
 *     { table: { head: ["Col", …], rows: [["cell", …], …] } }
 *     { cards: [{ icon, title, text }, …] }
 */

const textOf = (node) => (typeof node === "string" ? node : "");

const wordsIn = (sections) =>
  sections
    .flatMap((section) => section.body)
    .map((block) =>
      typeof block === "string"
        ? block
        : isValidElement(block)
          ? ""
          : textOf(block.note) ||
            (block.list || []).map(textOf).join(" ") ||
            (block.table?.rows || []).flat().join(" ") ||
            (block.cards || []).map((card) => `${card.title} ${card.text}`).join(" ")
    )
    .join(" ")
    .split(/\s+/).length;

/** Link inside legal text: a page of this website or the app. */
export const LegalLink = ({ to, children }) => (
  <SmartLink to={to} className="font-semibold text-brand underline-offset-4 hover:underline">
    {children}
  </SmartLink>
);

const Block = ({ block }) => {
  if (typeof block === "string" || isValidElement(block)) {
    return <p className="text-[16px] leading-[1.8] text-ink-soft">{block}</p>;
  }

  if (block.table) {
    return (
      <div className="overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[560px] text-left text-[14px]">
          <thead className="bg-paper text-[12px] text-ink-soft">
            <tr>
              {block.table.head.map((cell) => (
                <th key={cell} className="px-4 py-3 font-semibold">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {block.table.rows.map((row) => (
              <tr key={row[0]} className="align-top">
                {row.map((cell, i) => (
                  <td key={i} className={`px-4 py-3.5 leading-6 ${i === 0 ? "font-semibold text-ink" : "text-ink-soft"}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (block.cards) {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {block.cards.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex gap-3 rounded-2xl border border-line bg-white p-4 transition-colors hover:border-brand/40">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
              <Icon size={17} />
            </span>
            <span>
              <span className="block text-[15px] font-semibold text-ink">{title}</span>
              <span className="mt-0.5 block text-[14px] leading-6 text-ink-soft">{text}</span>
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (block.note) {
    return (
      <div className="flex gap-3 rounded-xl border-l-[3px] border-brand bg-brand-soft/60 p-4">
        <Info size={17} className="mt-0.5 shrink-0 text-brand" />
        <p className="text-[15px] leading-7 text-ink">{block.note}</p>
      </div>
    );
  }

  return (
    <ul className="space-y-2.5">
      {block.list.map((item, i) => (
        <li key={i} className="flex gap-3 text-[16px] leading-[1.75] text-ink-soft">
          <span className="mt-[7px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
            <Check size={11} strokeWidth={3} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
};

/** Section id currently in view (top part of the screen). */
const useActiveSection = (ids) => {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-100px 0px -65% 0px" }
    );
    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
};

const LegalDocument = ({ eyebrow = "Legal", title, intro, lastUpdated, highlights = [], sections, children }) => {
  const legal = useLegal();
  const ids = useMemo(() => sections.map((section) => section.id), [sections]);
  const active = useActiveSection(ids);
  const activeIndex = Math.max(0, ids.indexOf(active));
  const minutes = Math.max(1, Math.round(wordsIn(sections) / 200));

  usePageTitle(title);

  const toc = (
    <ol className="space-y-0.5">
      {sections.map((section, index) => {
        const isActive = section.id === active;
        return (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className={`flex items-start gap-2.5 rounded-lg px-3 py-2 text-[14px] leading-5 transition-colors ${
                isActive ? "bg-brand-soft font-semibold text-brand" : "text-ink-soft hover:bg-paper hover:text-ink"
              }`}
            >
              <span className={`w-5 shrink-0 tabular-nums ${isActive ? "text-brand" : "text-ink-soft/50"}`}>
                {String(index + 1).padStart(2, "0")}
              </span>
              {section.title}
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="page-heading" className="relative overflow-hidden border-b border-line bg-paper">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(14,26,43,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(14,26,43,0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        />

        <div className={`container relative pt-10 lg:pt-12 ${highlights.length ? "pb-28 sm:pb-32" : "pb-14 sm:pb-16"}`}>
          <nav aria-label="Breadcrumb" className="print:hidden">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-ink-soft">
              <li>
                <SmartLink to="/" className="hover:text-ink hover:underline">
                  Home
                </SmartLink>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight size={14} aria-hidden="true" className="text-ink-soft/60" />
                <span>Legal</span>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight size={14} aria-hidden="true" className="text-ink-soft/60" />
                <span aria-current="page" className="font-semibold text-ink">
                  {title}
                </span>
              </li>
            </ol>
          </nav>

          <p className="mt-10 flex items-center gap-2.5 text-[14px] font-semibold text-brand">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white">
              <Scale size={16} />
            </span>
            {eyebrow}
          </p>

          <h1
            id="page-heading"
            className="mt-5 max-w-3xl font-display text-[40px] font-semibold leading-[1.04] tracking-[-0.035em] !text-ink sm:text-[54px]"
          >
            {title}
          </h1>
          {intro && <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-ink-soft">{intro}</p>}

          <div className="mt-8 flex flex-wrap items-center gap-2.5 text-[13px] text-ink-soft">
            {lastUpdated && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5">
                <CalendarDays size={15} className="text-brand" />
                Last updated {lastUpdated}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5">
              <Clock size={15} className="text-brand" />
              {minutes} min read
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 font-medium transition-colors hover:border-brand/40 hover:text-ink print:hidden"
            >
              <Printer size={15} className="text-brand" />
              Print
            </button>
          </div>
        </div>
      </section>

      {/* The short version — cards overlapping the bottom of the hero */}
      {highlights.length > 0 && (
        <section aria-labelledby="short-version" className="container relative z-10 -mt-20">
          <h2 id="short-version" className="mb-3 text-[13px] font-semibold tracking-normal !text-ink-soft">
            The short version
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map(({ icon: Icon, title: cardTitle, text }) => (
              <div key={cardTitle} className="rounded-2xl border border-line bg-white p-5 shadow-[0_18px_40px_-24px_rgba(14,26,43,0.35)]">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Icon size={19} />
                </span>
                <p className="mt-4 text-[16px] font-semibold text-ink">{cardTitle}</p>
                <p className="mt-1 text-[14px] leading-6 text-ink-soft">{text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Body */}
      <div className="container py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
          {/* On this page (desktop) */}
          <aside className="hidden lg:block print:hidden">
            <div className="sticky top-24">
              <div className="rounded-2xl border border-line bg-white p-3">
                <p className="px-3 pb-2 pt-1 text-[12px] font-semibold text-ink-soft">On this page</p>
                {toc}
                <div className="mx-3 mb-1 mt-3 h-1 overflow-hidden rounded-full bg-paper-deep">
                  <div
                    className="h-full rounded-full bg-brand transition-all duration-300"
                    style={{ width: `${((activeIndex + 1) / sections.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </aside>

          <div className="min-w-0">
            {/* On this page (mobile) */}
            <details className="group mb-10 rounded-2xl border border-line bg-white p-4 lg:hidden print:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between text-[14px] font-semibold text-ink">
                On this page
                <ChevronDown size={16} className="transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-3">{toc}</div>
            </details>

            <article className="max-w-3xl space-y-14">
              {children}

              {sections.map((section, index) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ink text-[12px] font-bold tabular-nums text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-display text-[24px] font-semibold tracking-[-0.02em] !text-ink sm:text-[28px]">{section.title}</h2>
                  </div>
                  <div className="mt-5 space-y-4 sm:pl-11">
                    {section.body.map((block, i) => (
                      <Block key={i} block={block} />
                    ))}
                  </div>
                </section>
              ))}

              {/* Contact */}
              <section className="rounded-3xl bg-ink p-8 text-white sm:p-10 print:hidden">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="font-display text-[26px] font-semibold tracking-[-0.02em] !text-white">Still have questions?</h2>
                    <p className="mt-2 max-w-md text-[15px] leading-7 text-white/70">
                      We&apos;re happy to explain anything on this page. Write to us and we&apos;ll get back to you
                      {legal.supportResponseTime ? ` within ${legal.supportResponseTime}` : ""}.
                    </p>
                  </div>
                  <SmartLink
                    to={legal.contactEmail ? `mailto:${legal.contactEmail}` : APP_LINKS.contact}
                    className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:bg-paper"
                  >
                    <Mail size={17} />
                    {legal.contactEmail || "Contact us"}
                  </SmartLink>
                </div>
              </section>
            </article>
          </div>
        </div>
      </div>
    </>
  );
};

export default LegalDocument;
