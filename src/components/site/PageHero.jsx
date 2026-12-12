import { Check, ChevronRight } from "lucide-react";
import SmartLink from "../common/SmartLink";
import { Button, TextLink } from "./ui";
import { START_URL } from "../../config/site";

/*
 * Top of every inner page: breadcrumb, a big display heading, short intro, actions and ticks.
 * `aside` is the visual on the right (screenshot, templates, list). Without it the hero is centred.
 */
const PageHero = ({
  crumbs = [],
  icon: Icon,
  eyebrow,
  title,
  intro,
  primary = { to: START_URL, label: "Create your resume" },
  secondary,
  points = [],
  aside,
  tone = "paper",
}) => {
  const center = !aside;

  return (
    <section aria-labelledby="page-heading" className={`relative overflow-hidden border-b border-line ${tone === "white" ? "bg-white" : "bg-paper"}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(14,26,43,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(14,26,43,0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />

      <div
        className={`container relative grid grid-cols-[minmax(0,1fr)] gap-12 pb-16 pt-10 sm:pb-20 lg:pb-24 lg:pt-12 ${
          center ? "" : "lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16"
        }`}
      >
        <div className={center ? "mx-auto max-w-3xl text-center" : ""}>
          <nav aria-label="Breadcrumb">
            <ol className={`flex flex-wrap items-center gap-1.5 text-[13px] text-ink-soft ${center ? "justify-center" : ""}`}>
              <li>
                <SmartLink to="/" className="hover:text-ink hover:underline">
                  Home
                </SmartLink>
              </li>
              {crumbs.map((crumb, i) => (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  <ChevronRight size={14} aria-hidden="true" className="text-ink-soft/60" />
                  {i < crumbs.length - 1 ? (
                    <SmartLink to={crumb.to} className="hover:text-ink hover:underline">
                      {crumb.label}
                    </SmartLink>
                  ) : (
                    <span aria-current="page" className="font-semibold text-ink">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {eyebrow && (
            <p className={`mt-10 flex items-center gap-2.5 text-[14px] font-semibold text-brand ${center ? "justify-center" : ""}`}>
              {Icon && (
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white">
                  <Icon size={16} />
                </span>
              )}
              {eyebrow}
            </p>
          )}

          <h1
            id="page-heading"
            className={`relative z-0 font-display text-[40px] font-semibold leading-[1.04] tracking-[-0.035em] !text-ink sm:text-[54px] xl:text-[60px] ${
              eyebrow ? "mt-5" : "mt-10"
            }`}
          >
            {title}
          </h1>

          {intro && (
            <p className={`mt-6 text-[18px] leading-relaxed text-ink-soft ${center ? "mx-auto max-w-2xl" : "max-w-xl"}`}>
              {intro}
            </p>
          )}

          <div className={`mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 ${center ? "justify-center" : ""}`}>
            {primary && <Button to={primary.to}>{primary.label}</Button>}
            {secondary && <TextLink to={secondary.to}>{secondary.label}</TextLink>}
          </div>

          {points.length > 0 && (
            <ul className={`mt-9 flex flex-wrap gap-x-6 gap-y-2.5 ${center ? "justify-center" : ""}`}>
              {points.map((point) => (
                <li key={point} className="flex items-center gap-2 text-[14px] font-medium text-ink">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          )}
        </div>

        {aside && <div className="relative">{aside}</div>}
      </div>
    </section>
  );
};

export default PageHero;
