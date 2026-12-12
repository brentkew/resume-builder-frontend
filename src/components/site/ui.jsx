import { ArrowRight } from "lucide-react";
import SmartLink from "../common/SmartLink";

/*
 * Building blocks of the redesigned home page. Rules of the look:
 *   - two colours: ink (navy) and brand (logo blue), on paper (warm off-white) or white
 *   - hairline borders instead of shadows, glows and gradients
 *   - left-aligned headings in the display font, short plain copy
 */

/**
 * Where a section starts: a numbered chapter badge on a full-width line.
 *   center → line on both sides (for centred headings); otherwise the line runs to the right.
 */
export const SectionOpener = ({ index, label, icon: Icon, dark = false, center = false, className = "" }) => {
  const line = <span aria-hidden="true" className={`h-px flex-1 ${dark ? "bg-white/15" : "bg-line"}`} />;

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {center && line}
      <span
        className={`inline-flex shrink-0 items-center gap-2.5 rounded-full border py-1 pl-1 pr-4 ${
          dark ? "border-white/15 bg-white/5 text-white" : "border-line bg-white text-ink"
        }`}
      >
        {index ? (
          <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-brand px-2 text-[12px] font-bold text-white tabular-nums">
            {index}
          </span>
        ) : (
          <span aria-hidden="true" className="w-2" />
        )}
        {Icon && <Icon size={15} strokeWidth={2} className={dark ? "text-[#8db4ff]" : "text-brand"} />}
        <span className="text-[13px] font-semibold">{label}</span>
      </span>
      {line}
    </div>
  );
};

/** Section heading: "01 — Label" line, a display title and an optional intro. */
export const SectionHead = ({ index, label, title, intro, className = "", dark = false, center = false }) => (
  <header className={`max-w-2xl ${center ? "mx-auto text-center" : ""} ${className}`}>
    {label && (
      <p className={`flex items-center gap-3 text-[13px] font-semibold ${dark ? "text-white/60" : "text-ink-soft"}`}>
        {index && <span className={dark ? "text-white" : "text-brand"}>{index}</span>}
        <span aria-hidden="true" className={`h-px w-8 ${dark ? "bg-white/30" : "bg-line"}`} />
        {label}
      </p>
    )}
    <h2
      className={`mt-4 font-display text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[44px] ${
        dark ? "!text-white" : "!text-ink"
      }`}
    >
      {title}
    </h2>
    {intro && (
      <p className={`mt-5 text-[17px] leading-relaxed ${dark ? "text-white/70" : "text-ink-soft"}`}>{intro}</p>
    )}
  </header>
);

/** Solid button. variant: "brand" (blue) | "ink" (navy) | "light" (white, for dark backgrounds). */
export const Button = ({ to, children, variant = "brand", arrow = true, className = "" }) => {
  const tones = {
    brand: "bg-brand text-white hover:bg-brand-dark",
    ink: "bg-ink text-white hover:bg-[#1b2a40]",
    light: "bg-white text-ink hover:bg-paper",
  };

  return (
    <SmartLink
      to={to}
      className={`group inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-[15px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${tones[variant]} ${className}`}
    >
      {children}
      {arrow && <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />}
    </SmartLink>
  );
};

/** Quiet text link with an underline that appears on hover. */
export const TextLink = ({ to, children, className = "", dark = false }) => (
  <SmartLink
    to={to}
    className={`group inline-flex items-center gap-1.5 text-[15px] font-semibold underline-offset-4 hover:underline ${
      dark ? "text-white" : "text-ink"
    } ${className}`}
  >
    {children}
    <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
  </SmartLink>
);

/** Yellow marker stroke behind a word or two of a heading. `onDark` keeps the text readable on navy/blue. */
export const Marker = ({ children, onDark = false }) => (
  <span className="relative isolate inline-block">
    <span
      aria-hidden="true"
      className={`absolute -left-1 -right-1.5 bottom-[0.06em] -z-10 h-[0.32em] -rotate-1 rounded-[3px] ${onDark ? "bg-marker/80" : "bg-marker/90"}`}
    />
    {children}
  </span>
);
