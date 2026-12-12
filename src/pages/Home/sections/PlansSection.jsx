import { ArrowRight, Check, Crown, Gem } from "lucide-react";
import Link from "../../../components/common/SmartLink";
import { SectionHead, SectionOpener } from "../../../components/site/ui";
import { PRODUCT, START_URL } from "../../../config/site";
import { LOOKS } from "../../../config/templateCounts";

/**
 * Free vs Premium, without prices: prices, billing periods and what each plan includes are
 * managed in the app (Super Admin → Plans & Pricing) and can change, so the website only shows
 * the idea of each plan. Signed-in users see the live prices on the app's pricing page.
 */

const FREE = [
  "Build and edit your resume",
  "Professional, ATS-friendly templates",
  "Content editor with drag & drop sections",
  "Auto-save and undo / redo",
  "Cover letter editor",
];

const PREMIUM = [
  LOOKS.resume && LOOKS.coverLetter
    ? `All ${LOOKS.resume} resume and ${LOOKS.coverLetter} cover letter templates`
    : `All ${PRODUCT.resumeTemplates} resume and ${PRODUCT.coverLetterTemplates} cover letter designs`,
  "Premium fonts, custom colours and profile photo",
  "ATS checker and Tailor to a Job",
  "LinkedIn analyzer and job tracker",
  "Import your old resume from PDF",
  "PDF / text download and shareable link",
];

const PlansSection = ({ index = "09" }) => (
  <section id="plans" aria-labelledby="plans-heading" className="scroll-mt-24 bg-white py-20 sm:py-24">
    <div className="container">
      <SectionOpener center index={index} label="Plans" icon={Gem} />

      <SectionHead
        center
        title={
          <span id="plans-heading">
            Start free.{" "}
            <span className="relative inline-block">
              <span aria-hidden="true" className="absolute -left-1 -right-1.5 bottom-[0.06em] -z-10 h-[0.32em] -rotate-1 rounded-[3px] bg-marker/90" />
              Upgrade when you apply.
            </span>
          </span>
        }
        intro="Build your resume for free. Go Premium for the weeks you need every design and every career tool."
        className="relative z-0 mt-10 [&>h2]:mt-0"
      />

      <div className="mx-auto mt-14 grid max-w-5xl items-stretch gap-5 md:grid-cols-[1fr_1.12fr]">
        {/* Free */}
        <article className="flex flex-col rounded-[28px] border border-line bg-paper p-7 sm:p-9">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-ink-soft">For getting started</p>
          <h3 className="mt-2.5 font-display text-[30px] font-semibold tracking-[-0.02em] !text-ink">Free</h3>
          <p className="mt-1.5 text-[15px] text-ink-soft">Everything you need to build a great resume.</p>

          <ul className="mt-7 flex-1 space-y-3.5 border-t border-line pt-7">
            {FREE.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] text-ink">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-ink-soft ring-1 ring-line">
                  <Check size={12} strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <Link
            to={START_URL}
            className="mt-9 inline-flex items-center justify-center gap-2 rounded-lg border border-line px-5 py-3 text-[15px] font-semibold text-ink transition-colors bg-white hover:border-ink/30"
          >
            Create free account
          </Link>
        </article>

        {/* Premium */}
        <article className="relative flex flex-col overflow-hidden rounded-[28px] bg-ink p-7 text-white shadow-[0_40px_80px_-40px_rgba(14,26,43,0.7)] sm:p-9">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border-[44px] border-brand/40" />

          <div className="relative flex items-start justify-between gap-3">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-white/55">For applying</p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-marker px-3 py-1 text-[12px] font-bold text-ink">
              <Crown size={13} />
              Most popular
            </span>
          </div>
          <h3 className="relative mt-2.5 font-display text-[30px] font-semibold tracking-[-0.02em] !text-white">Premium</h3>
          <p className="relative mt-1.5 text-[15px] text-white/70">Every design and every career tool.</p>

          <p className="relative mt-7 border-t border-white/10 pt-7 text-[13px] font-semibold text-white/55">Everything in Free, plus:</p>
          <ul className="relative mt-4 flex-1 space-y-3.5">
            {PREMIUM.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] text-white">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <Check size={12} strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <Link
            to={START_URL}
            className="group relative mt-9 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-[15px] font-semibold text-ink transition-colors hover:bg-paper"
          >
            Start free, upgrade anytime
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </article>
      </div>

      <p className="mx-auto mt-6 max-w-2xl text-center text-[13px] leading-relaxed text-ink-soft">
        Current prices and exactly what each plan includes are shown on the pricing page after you sign in.
        Cancel anytime.
      </p>
    </div>
  </section>
);

export default PlansSection;
