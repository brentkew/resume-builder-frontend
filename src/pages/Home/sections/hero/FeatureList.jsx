import { useEffect, useRef } from "react";
import { AUTOPLAY_SECONDS } from "./heroData";

/*
 * The hero's feature switcher (desktop): one compact card. A row of icon tabs on top, the active
 * feature's title and text below, and — while the hero plays by itself — a bar along the bottom
 * that fills until the next feature. Keyboard: arrow keys, Home, End.
 */
const FeatureList = ({ features, activeIndex, onSelect, onAdvance, playing, paused }) => {
  const buttons = useRef([]);
  const active = features[activeIndex];

  const onKeyDown = (event) => {
    const last = features.length - 1;
    const next = {
      ArrowDown: activeIndex === last ? 0 : activeIndex + 1,
      ArrowRight: activeIndex === last ? 0 : activeIndex + 1,
      ArrowUp: activeIndex === 0 ? last : activeIndex - 1,
      ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    onSelect(next);
    buttons.current[next]?.focus();
  };

  return (
    <div className="relative hidden overflow-hidden rounded-2xl border border-line bg-white p-4 shadow-[0_18px_40px_-24px_rgba(14,26,43,0.35)] lg:block">
      <div className="flex items-center gap-3">
        <div role="tablist" aria-label="What you can do" onKeyDown={onKeyDown} className="flex gap-1.5">
          {features.map((feature, index) => {
            const selected = index === activeIndex;
            const Icon = feature.icon;
            return (
              <button
                key={feature.id}
                ref={(el) => (buttons.current[index] = el)}
                type="button"
                role="tab"
                id={`hero-tab-${feature.id}`}
                aria-selected={selected}
                aria-controls="hero-stage"
                aria-label={feature.title}
                title={feature.title}
                tabIndex={selected ? 0 : -1}
                onClick={() => onSelect(index)}
                className={`flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
                  selected
                    ? "bg-brand text-white shadow-[0_8px_18px_-6px_rgba(29,99,224,0.6)]"
                    : "bg-paper text-ink-soft hover:bg-paper-deep hover:text-ink"
                }`}
              >
                <Icon size={19} strokeWidth={1.9} />
              </button>
            );
          })}
        </div>
        <span className="ml-auto text-[12px] font-semibold tabular-nums text-ink-soft">
          <span className="text-brand">0{activeIndex + 1}</span> / 0{features.length}
        </span>
      </div>

      <div key={active.id} className="rp-fade-in mt-4 pb-1">
        <p className="text-[16px] font-semibold text-ink">{active.title}</p>
        <p className="mt-1 text-[14px] leading-relaxed text-ink-soft">{active.text}</p>
      </div>

      {/* progress while the hero plays by itself */}
      {playing && (
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-brand-soft">
          <span
            key={active.id}
            onAnimationEnd={onAdvance}
            className="rp-progress block h-full bg-brand"
            style={{ animationDuration: `${AUTOPLAY_SECONDS}s`, animationPlayState: paused ? "paused" : "running" }}
          />
        </span>
      )}
    </div>
  );
};

export default FeatureList;

/**
 * Phones and tablets: the same features as a row of tabs right above the picture, so a tap
 * changes something the visitor can see. The active feature's text shows under the row.
 */
export const FeatureTabs = ({ features, activeIndex, onSelect }) => {
  const active = features[activeIndex];
  const rowRef = useRef(null);

  // Keep the selected tab visible in the scrolling row (only the row scrolls, never the page).
  useEffect(() => {
    const row = rowRef.current;
    const tab = row?.children[activeIndex];
    if (!row || !tab) return;
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [activeIndex]);

  return (
    <div className="mb-6 lg:hidden">
      <div ref={rowRef} role="tablist" aria-label="What you can do" className="relative -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
        {features.map((feature, index) => {
          const selected = index === activeIndex;
          const Icon = feature.icon;
          return (
            <button
              key={feature.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="hero-stage"
              onClick={() => onSelect(index)}
              className={`flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-[14px] font-semibold transition-colors ${
                selected ? "border-ink bg-ink text-white" : "border-line bg-white text-ink"
              }`}
            >
              <Icon size={15} strokeWidth={1.9} />
              {feature.title}
            </button>
          );
        })}
      </div>
      <p key={active.id} className="rp-fade-in mt-3 text-[15px] leading-relaxed text-ink-soft">
        {active.text}
      </p>
    </div>
  );
};
