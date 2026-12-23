import { ArrowUpRight } from "lucide-react";
import SmartLink from "../common/SmartLink";
import { FEATURE_PAGES } from "../../config/pages";

/** "Keep exploring": links to the other product pages, shown near the bottom of each inner page. */
const RelatedPages = ({ current, title = "Keep exploring", tone = "paper" }) => {
  const pages = FEATURE_PAGES.filter((page) => page.id !== current);

  return (
    <section aria-labelledby="related-heading" className={`border-t border-line py-16 sm:py-20 ${tone === "white" ? "bg-white" : "bg-paper"}`}>
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="related-heading" className="font-display text-[28px] font-semibold tracking-[-0.025em] !text-ink sm:text-[32px]">
            {title}
          </h2>
          <SmartLink to="/features" className="text-[14px] font-semibold text-brand underline-offset-4 hover:underline">
            All features
          </SmartLink>
        </div>

        <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {pages.map(({ id, path, name, icon: Icon, text }) => (
            <li key={id} className="bg-white">
              <SmartLink to={path} className="group flex h-full flex-col p-5 transition-colors hover:bg-brand-soft/50">
                <span className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon size={19} />
                  </span>
                  <ArrowUpRight size={18} className="text-ink-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                </span>
                <span className="mt-5 text-[16px] font-semibold text-ink">{name}</span>
                <span className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">{text}</span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default RelatedPages;
