import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Cookie, X } from "lucide-react";

import CookieDialog from "./CookieDialog";
import { COOKIE_BUTTON_HIDDEN_KEY } from "../../config/cookies";

/**
 * One cookies popup for the whole website. Anything can open it:
 *   const openCookies = useCookieDialog();   →   <button onClick={openCookies}>
 * Used by the footer cookie link, the sticky 🍪 button and the Cookie Policy page.
 */
const CookieContext = createContext(() => {});

export const useCookieDialog = () => useContext(CookieContext);

const readHidden = () => {
  try {
    return localStorage.getItem(COOKIE_BUTTON_HIDDEN_KEY) === "1";
  } catch {
    return false;
  }
};

/** Sticky 🍪 button (bottom-left). × hides it on this device until "Clear my saved choices". */
const CookieFloatingButton = ({ onOpen }) => {
  const [hidden, setHidden] = useState(readHidden);

  useEffect(() => {
    const show = () => setHidden(readHidden());
    window.addEventListener("site-storage-cleared", show);
    return () => window.removeEventListener("site-storage-cleared", show);
  }, []);

  const hide = () => {
    try {
      localStorage.setItem(COOKIE_BUTTON_HIDDEN_KEY, "1");
    } catch {
      /* private mode: hidden for this visit only */
    }
    setHidden(true);
  };

  if (hidden) return null;

  return (
    <div className="group fixed bottom-6 left-6 z-[90] print:hidden">
      <button
        type="button"
        onClick={onOpen}
        aria-label="How we use cookies"
        title="How we use cookies"
        className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-white text-brand shadow-lg shadow-ink/10 transition-all hover:-translate-y-0.5 hover:bg-brand-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
      >
        <Cookie size={22} />
      </button>
      <button
        type="button"
        onClick={hide}
        aria-label="Hide cookie button"
        title="Hide"
        className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-white shadow ring-2 ring-white transition-colors hover:bg-brand"
      >
        <X size={12} />
      </button>
    </div>
  );
};

export const CookieProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const openCookies = useCallback(() => setOpen(true), []);

  return (
    <CookieContext.Provider value={openCookies}>
      {children}
      <CookieFloatingButton onOpen={openCookies} />
      <CookieDialog open={open} onClose={() => setOpen(false)} />
    </CookieContext.Provider>
  );
};
