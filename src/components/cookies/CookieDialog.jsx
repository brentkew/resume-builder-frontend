import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AppWindow, ArrowUpRight, Check, Cookie, Lock, Settings2, ShieldCheck, X } from "lucide-react";

import { COOKIE_GROUPS, COOKIE_POLICY, clearSiteStorage, isItemStored } from "../../config/cookies";
import { useLegal } from "../../config/legal";

const GROUP_ICONS = {
  lock: Lock,
  settings: Settings2,
  app: AppWindow,
};

const CookieItem = ({ item, stored }) => (
  <li className="rounded-xl border border-line bg-white p-3.5">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <p className="text-[14px] font-semibold text-ink">{item.title}</p>
      {stored && (
        <span className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-2 py-0.5 text-[11px] font-semibold text-brand">
          <Check size={12} strokeWidth={3} /> Saved on your device
        </span>
      )}
    </div>
    <p className="mt-1 text-[14px] leading-6 text-ink-soft">{item.purpose}</p>
    <p className="mt-1.5 text-[12px] text-ink-soft/80">
      Kept: {item.duration} · By: {item.provider}
    </p>
  </li>
);

/**
 * "How we use cookies" popup: what the website saves in this browser and why.
 * Native <dialog>: Esc closes it, focus stays inside, the page behind can't be clicked.
 */
const CookieDialog = ({ open, onClose }) => {
  const ref = useRef(null);
  const [cleared, setCleared] = useState(false);
  const legal = useLegal();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setCleared(false);
      dialog.showModal();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const clear = () => {
    clearSiteStorage();
    setCleared(true); // re-render → badges are checked again
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
      aria-labelledby="cookie-dialog-title"
      className="m-auto w-[min(42rem,calc(100vw-2rem))] max-h-[85vh] overflow-hidden rounded-2xl border border-line bg-paper p-0 text-ink shadow-2xl backdrop:bg-ink/50 backdrop:backdrop-blur-[2px]"
    >
      <div className="flex max-h-[85vh] flex-col">
        <header className="flex items-center gap-3 border-b border-line bg-white px-6 py-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white">
            <Cookie size={20} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="cookie-dialog-title" className="font-display text-[20px] font-semibold tracking-[-0.02em] !text-ink">
              {COOKIE_POLICY.title}
            </h2>
            {legal.cookiesUpdated && <p className="text-[12px] text-ink-soft">Last updated {legal.cookiesUpdated}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-paper hover:text-ink"
          >
            <X size={18} />
          </button>
        </header>

        <div className="space-y-6 overflow-y-auto px-6 py-5">
          <div className="space-y-3">
            <p className="text-[15px] leading-7 text-ink-soft">{COOKIE_POLICY.intro}</p>
            <ul className="flex flex-wrap gap-2">
              {COOKIE_POLICY.promises.map((text) => (
                <li key={text} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[12px] font-semibold text-ink">
                  <ShieldCheck size={14} className="text-brand" /> {text}
                </li>
              ))}
            </ul>
          </div>

          {COOKIE_GROUPS.map((group) => {
            const Icon = GROUP_ICONS[group.icon] || Cookie;
            return (
              <section key={group.id}>
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <Icon size={16} />
                  </span>
                  <div>
                    <h3 className="flex flex-wrap items-center gap-2 text-[15px] font-semibold tracking-normal !text-ink">
                      {group.title}
                      {group.alwaysOn && (
                        <span className="rounded-full bg-paper-deep px-2 py-0.5 text-[11px] font-semibold text-ink-soft">Always on</span>
                      )}
                    </h3>
                    <p className="mt-0.5 text-[13px] leading-6 text-ink-soft">{group.description}</p>
                    {group.link && (
                      <a href={group.link.href} className="mt-1 inline-flex items-center gap-1 text-[13px] font-semibold text-brand hover:underline">
                        {group.link.label} <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>
                {group.items.length > 0 && (
                  <ul className="mt-3 space-y-2 sm:pl-11">
                    {group.items.map((item) => (
                      <CookieItem key={item.title} item={item} stored={open && isItemStored(item)} />
                    ))}
                  </ul>
                )}
              </section>
            );
          })}

          <p className="rounded-xl border border-line bg-white p-3.5 text-[13px] leading-6 text-ink-soft">
            You can also delete cookies and site data at any time in your browser settings. The website keeps working —
            it just forgets the notes above.
          </p>
        </div>

        <footer className="flex flex-col-reverse items-center justify-between gap-3 border-t border-line bg-white px-6 py-4 sm:flex-row">
          <div className="flex items-center gap-4 text-[13px] text-ink-soft">
            <Link to="/cookies" onClick={onClose} className="underline-offset-2 hover:text-brand hover:underline">
              Cookie Policy
            </Link>
            <Link to="/privacy" onClick={onClose} className="underline-offset-2 hover:text-brand hover:underline">
              Privacy Policy
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={clear}
              disabled={cleared}
              title="Forgets your saved choices on this device."
              className="rounded-lg border border-line bg-white px-3.5 py-2 text-[13px] font-semibold text-ink transition-colors hover:bg-paper disabled:cursor-default disabled:opacity-60"
            >
              {cleared ? "Done — choices cleared" : "Clear my saved choices"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-brand px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Got it
            </button>
          </div>
        </footer>
      </div>
    </dialog>
  );
};

export default CookieDialog;
