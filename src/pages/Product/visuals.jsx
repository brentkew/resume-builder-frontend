import { HERO_TEMPLATES } from "../Home/sections/hero/heroData";

/*
 * Hero visuals for the product pages. Template images are real; people and scores are examples.
 */

const FAN = [
  { left: "2%", top: "12%", rotate: -7, z: 1 },
  { left: "22%", top: "2%", rotate: 0, z: 3 },
  { left: "42%", top: "12%", rotate: 7, z: 2 },
];

/** Three real templates fanned out on a blue panel. */
export const TemplateFan = () => (
  <div aria-hidden="true" className="group relative mx-auto aspect-[1/0.92] w-full max-w-[560px] overflow-hidden rounded-[28px] bg-brand">
    <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:22px_22px]" />
    <div className="absolute inset-x-[6%] top-[10%] h-full">
      {HERO_TEMPLATES.slice(0, 3).map((template, i) => (
        <img
          key={template.id}
          src={template.image}
          alt=""
          decoding="async"
          className="absolute w-[56%] rounded-[4px] bg-white shadow-[0_30px_60px_-20px_rgba(6,24,70,0.6)] transition-transform duration-500 ease-out group-hover:-translate-y-3"
          style={{ left: FAN[i].left, top: FAN[i].top, zIndex: FAN[i].z, rotate: `${FAN[i].rotate}deg`, transitionDelay: `${i * 60}ms` }}
        />
      ))}
    </div>
  </div>
);

/** A real app screenshot in a simple frame, labelled as an example. */
export const ScreenFrame = ({ src, alt, label = "Example" }) => (
  <figure className="relative mx-auto w-full max-w-[600px]">
    <div className="overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-[0_30px_70px_-35px_rgba(14,26,43,0.45)]">
      <img src={src} alt={alt} decoding="async" className="w-full rounded-xl" />
    </div>
    <figcaption className="absolute -top-3 left-5 rounded-full bg-marker px-3 py-1 text-[12px] font-semibold text-ink">{label}</figcaption>
  </figure>
);

/** A white card listing items with an icon, a name and one line. */
export const ListCard = ({ title, items }) => (
  <div className="rounded-2xl border border-line bg-white p-2 shadow-[0_24px_60px_-30px_rgba(14,26,43,0.35)]">
    <p className="px-4 pb-2 pt-3 text-[12px] font-semibold uppercase tracking-wider text-ink-soft">{title}</p>
    <ul>
      {items.map(({ icon: Icon, name, text, soon }) => (
        <li key={name} className="flex items-center gap-4 border-t border-line px-4 py-3.5 first:border-t-0">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <Icon size={18} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-2 text-[15px] font-semibold text-ink">
              {name}
              {soon && <span className="rounded-full bg-marker px-2 py-0.5 text-[11px] font-semibold text-ink">Soon</span>}
            </span>
            <span className="block text-[14px] text-ink-soft">{text}</span>
          </span>
        </li>
      ))}
    </ul>
  </div>
);
