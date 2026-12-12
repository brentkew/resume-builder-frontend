import { ArrowRight, BadgeCheck, FileDown, LayoutTemplate } from "lucide-react";
import Link from "../../../components/common/SmartLink";
import { PRODUCT, START_URL } from "../../../config/site";
import { LOOKS } from "../../../config/templateCounts";
import { HERO_TEMPLATES } from "./hero/heroData";

/*
 * Closing call to action: a brand-blue panel with white around it (like the career-tools panel),
 * the main button, and real templates fanned out on the right.
 */

const FACTS = [
  { icon: BadgeCheck, label: "Free to start" },
  { icon: LayoutTemplate, label: LOOKS.resume ? `${LOOKS.resume} templates` : `${PRODUCT.resumeTemplates} designs, any colour` },
  { icon: FileDown, label: "PDF download" },
];

/* position of each fanned template: left %, rotation, depth */
const FAN = [
  { left: "0%", rotate: -10, top: "18%", z: 1 },
  { left: "22%", rotate: -3, top: "8%", z: 2 },
  { left: "44%", rotate: 5, top: "12%", z: 3 },
];

const FinalCTA = () => (
  <section aria-labelledby="final-cta-heading" className="bg-white p-3 sm:p-5">
    <div className="relative overflow-hidden rounded-[32px] bg-brand sm:rounded-[40px]">
      {/* dot texture + ring */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:linear-gradient(to_right,black,transparent_80%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full border-[64px] border-white/10" />

      <div className="container relative grid items-center gap-12 pt-16 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-10 lg:pt-0">
        <div className="lg:py-24">
          <h2
            id="final-cta-heading"
            className="font-display text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] !text-white sm:text-[54px] lg:text-[60px]"
          >
            Your next application{" "}
            <span className="relative isolate inline-block">
              <span aria-hidden="true" className="absolute -left-1.5 -right-2 bottom-[0.06em] -z-10 h-[0.3em] -rotate-1 rounded-[4px] bg-marker" />
              <span className="relative text-ink">starts here.</span>
            </span>
          </h2>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/80">
            Pick a design, add your experience and download a resume you're proud to send — with a
            matching cover letter when you need one.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to={START_URL}
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-[16px] font-semibold text-ink shadow-[0_16px_30px_-14px_rgba(6,24,70,0.6)] transition-colors hover:bg-paper"
            >
              Create your resume
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/templates"
              className="group inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-[16px] font-semibold text-white ring-1 ring-inset ring-white/35 transition-colors hover:bg-white/10"
            >
              See all templates
            </Link>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
            {FACTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-[14px] font-semibold text-white">
                <Icon size={17} className="text-marker" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* fanned real templates, cut off by the panel's bottom edge */}
        <div aria-hidden="true" className="group relative mx-auto h-[300px] w-full max-w-[520px] sm:h-[380px] lg:h-full lg:min-h-[460px]">
          {HERO_TEMPLATES.slice(0, 3).map((template, i) => (
            <img
              key={template.id}
              src={template.image}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute w-[56%] rounded-[4px] bg-white shadow-[0_30px_60px_-20px_rgba(6,24,70,0.6)] transition-transform duration-500 ease-out group-hover:-translate-y-3"
              style={{
                left: FAN[i].left,
                top: FAN[i].top,
                zIndex: FAN[i].z,
                rotate: `${FAN[i].rotate}deg`,
                transitionDelay: `${i * 60}ms`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default FinalCTA;
