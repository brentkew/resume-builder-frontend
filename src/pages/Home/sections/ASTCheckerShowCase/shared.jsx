import { useEffect, useState } from "react";
import { Check, Maximize2, X } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Accent palette shared by every step                                 */
/* ------------------------------------------------------------------ */
export const ACCENTS = {
  pink: {
    soft: "bg-pink-50 text-pink-600",
    text: "text-pink-600",
    border: "border-pink-100",
    ring: "hover:ring-pink-200",
    panel: "from-pink-50/80 via-white to-violet-50/60",
  },
  violet: {
    soft: "bg-violet-50 text-violet-600",
    text: "text-violet-600",
    border: "border-violet-100",
    ring: "hover:ring-violet-200",
    panel: "from-violet-50/80 via-white to-pink-50/60",
  },
  green: {
    soft: "bg-emerald-50 text-emerald-600",
    text: "text-emerald-600",
    border: "border-emerald-100",
    ring: "hover:ring-emerald-200",
    panel: "from-emerald-50/70 via-white to-violet-50/50",
  },
  amber: {
    soft: "bg-amber-50 text-amber-600",
    text: "text-amber-600",
    border: "border-amber-100",
    ring: "hover:ring-amber-200",
    panel: "from-amber-50/70 via-white to-pink-50/50",
  },
};

/* ------------------------------------------------------------------ */
/* Text building blocks                                                */
/* ------------------------------------------------------------------ */
export function StepLabel({ number, children }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-violet-600 text-sm font-extrabold text-white shadow-lg shadow-pink-200/60">
        {number}
      </span>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-violet-600">
          Step {number} of 04
        </p>
        <p className="text-sm font-bold text-slate-900">{children}</p>
      </div>
    </div>
  );
}

export function SectionHeading({ eyebrow, title, description, as: Tag = "h3" }) {
  return (
    <div>
      {eyebrow && (
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-pink-600">
          {eyebrow}
        </p>
      )}
      <Tag className="max-w-md text-2xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-[28px]">
        {title}
      </Tag>
      {description && (
        <p className="mt-3 max-w-md text-[15px] leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

export function FeatureList({ items }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-violet-600 text-white">
            <Check size={12} strokeWidth={3} />
          </span>
          <span className="text-sm leading-6 text-slate-700">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Icon + title + description row used for insights / benefits lists */
export function InfoRow({ icon: Icon, title, description, color = "pink" }) {
  return (
    <div className="group flex items-start gap-3">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${ACCENTS[color].soft}`}
      >
        <Icon size={17} />
      </span>
      <div>
        <p className="text-sm font-bold text-slate-800">{title}</p>
        <p className="mt-0.5 text-[13px] leading-5 text-slate-500">
          {description}
        </p>
      </div>
    </div>
  );
}

/** Small tip strip shown under a screenshot panel */
export function TipNote({ icon: Icon, color = "pink", children }) {
  return (
    <div className="mt-4 flex items-center gap-3 rounded-xl border border-white bg-white/90 px-3 py-2.5 shadow-sm">
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${ACCENTS[color].soft}`}
      >
        <Icon size={15} />
      </span>
      <p className="text-xs font-medium leading-5 text-slate-600">{children}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Visual panel wrapper (gradient card with header)                    */
/* ------------------------------------------------------------------ */
export function ShowcasePanel({
  icon: Icon,
  title,
  badge,
  color = "pink",
  className = "",
  children,
}) {
  const accent = ACCENTS[color];

  return (
    <div
      className={`relative rounded-3xl border bg-gradient-to-br p-3 shadow-sm sm:p-5 ${accent.border} ${accent.panel} ${className}`}
    >
      <div className="mb-4 flex items-center justify-between gap-3 px-1">
        <div className="flex min-w-0 items-center gap-2.5">
          {Icon && (
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm ${accent.text}`}
            >
              <Icon size={16} />
            </span>
          )}
          <p className="truncate text-sm font-bold text-slate-800">{title}</p>
        </div>
        {badge && (
          <span
            className={`shrink-0 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold shadow-sm ${accent.text}`}
          >
            {badge}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Screenshot frame + lightbox                                         */
/* ------------------------------------------------------------------ */
export function Lightbox({ src, alt, caption, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm sm:p-8"
    >
      <figure
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          autoFocus
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/80 text-white transition hover:bg-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <X size={18} />
        </button>
        <div className="min-h-0 overflow-auto bg-slate-50 p-3 sm:p-5">
          <img src={src} alt={alt} className="mx-auto block h-auto max-w-full" />
        </div>
        {caption && (
          <figcaption className="border-t border-slate-100 px-5 py-3 text-center text-sm font-semibold text-slate-700">
            {caption}
          </figcaption>
        )}
      </figure>
    </div>
  );
}

/**
 * Browser-style frame for product screenshots.
 *
 * - `aspect`: optional Tailwind aspect class (e.g. "aspect-[4/5]") to make
 *   several screenshots line up in a grid. Without it the image keeps its
 *   natural ratio so nothing is letter-boxed.
 * - `maxWidth`: limits the frame width so small/portrait screenshots are not
 *   upscaled and blurry.
 * - Click / Enter opens a full-size lightbox.
 */
export function Screenshot({
  src,
  alt,
  caption,
  aspect,
  maxWidth = "",
  color = "pink",
  className = "",
}) {
  const [open, setOpen] = useState(false);

  return (
    <figure className={`mx-auto w-full min-w-0 ${maxWidth} ${className}`}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge: ${alt}`}
        className={`group block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-white text-left shadow-[0_10px_30px_rgba(148,163,184,0.18)] ring-1 ring-slate-200/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(168,85,247,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 ${ACCENTS[color].ring}`}
      >
        {/* window chrome */}
        <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50/80 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-rose-300" />
          <span className="h-2 w-2 rounded-full bg-amber-300" />
          <span className="h-2 w-2 rounded-full bg-emerald-300" />
          <span className="ml-auto flex items-center gap-1 text-[10px] font-semibold text-slate-400 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 size={11} /> Click to enlarge
          </span>
        </div>

        <div
          className={`relative overflow-hidden bg-gradient-to-b from-slate-50 to-white ${
            aspect ? `${aspect} flex items-start justify-center p-2 sm:p-3` : ""
          }`}
        >
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className={`block transition-transform duration-500 group-hover:scale-[1.015] ${
              aspect
                ? "max-h-full max-w-full rounded-md object-contain"
                : "h-auto w-full"
            }`}
          />
        </div>
      </button>

      {caption && (
        <figcaption className="mt-3 text-center text-xs font-semibold text-slate-600">
          {caption}
        </figcaption>
      )}

      {open && (
        <Lightbox
          src={src}
          alt={alt}
          caption={caption}
          onClose={() => setOpen(false)}
        />
      )}
    </figure>
  );
}
