import { APP_LINKS } from "./site";
import { SETTINGS_CACHE_KEY } from "./legal";

/**
 * Cookies & storage on the WEBSITE (this project), shown in the 🍪 popup and on /cookies.
 * Same structure as resume-builder-admin/src/config/cookieConfig.js, but this list only covers
 * what the website saves. The app (a different address) has its own list and its own 🍪 button.
 *
 * `keys` (developer-only, never shown) are the real storage names, used for the
 * "Saved on your device" badge and "Clear my saved choices". Exact name, or a prefix ending in "*".
 * Keep this list in sync when the website starts saving something new.
 */

export const COOKIE_POLICY = {
  title: "How we use cookies",
  intro:
    "Cookies are small files that a website saves in your browser. This website uses almost none: only two small notes that make it work smoothly. No cookies are set just by reading our pages.",
  promises: ["No advertising cookies", "No analytics or tracking", "We never sell your data"],
};

/** localStorage key: visitor closed the sticky cookie button. */
export const COOKIE_BUTTON_HIDDEN_KEY = "cookie-button:hidden";

export const COOKIE_GROUPS = [
  {
    id: "necessary",
    icon: "lock",
    title: "Needed for the website",
    description: "Small notes saved only in your browser so the website works properly. They are not used to identify you.",
    alwaysOn: true,
    items: [
      {
        title: "Company details",
        purpose: "Remembers our company name and contact details, so the legal pages open quickly next time.",
        duration: "Until it is updated",
        provider: "ResumePilot",
        keys: { local: [SETTINGS_CACHE_KEY] },
      },
    ],
  },
  {
    id: "preferences",
    icon: "settings",
    title: "Remembering your choices",
    description: "Saved only on your own device. Never sent to us.",
    items: [
      {
        title: "Hidden cookie button",
        purpose: "If you close the round 🍪 button, this remembers that so it stays hidden.",
        duration: "Until you clear it",
        provider: "ResumePilot",
        keys: { local: [COOKIE_BUTTON_HIDDEN_KEY] },
      },
    ],
  },
  {
    id: "app",
    icon: "app",
    title: "When you sign in to the app",
    description:
      "Creating an account, building resumes and paying happen in our app, on its own address. The app needs a login cookie (Clerk) and, only at checkout, our payment partner's fraud-protection cookies (Stripe). They are listed in the app's own cookie policy.",
    items: [],
    link: { label: "The app's cookie list", href: APP_LINKS.cookies },
  },
];

/* ---------------------------------------------------------------- helpers (not shown to users) */

const matches = (key, pattern) => (pattern.endsWith("*") ? key.startsWith(pattern.slice(0, -1)) : key === pattern);

const storeFor = (type) => {
  try {
    return type === "local" ? window.localStorage : type === "session" ? window.sessionStorage : null;
  } catch {
    return null;
  }
};

const listKeys = (type) => {
  try {
    if (type === "cookie") return document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter(Boolean);
    const store = storeFor(type);
    return store ? Object.keys(store) : [];
  } catch {
    return [];
  }
};

/** True when something from this item is saved in this browser right now. */
export const isItemStored = (item) =>
  Object.entries(item.keys || {}).some(([type, patterns]) => listKeys(type).some((key) => patterns.some((p) => matches(key, p))));

/** Removes the website's saved choices on this device (the "needed" notes stay). */
export const clearSiteStorage = () => {
  COOKIE_GROUPS.filter((group) => !group.alwaysOn)
    .flatMap((group) => group.items)
    .forEach((item) => {
      ["local", "session"].forEach((type) => {
        const patterns = item.keys?.[type];
        const store = storeFor(type);
        if (!patterns || !store) return;
        listKeys(type)
          .filter((key) => patterns.some((p) => matches(key, p)))
          .forEach((key) => store.removeItem(key));
      });
    });
  window.dispatchEvent(new Event("site-storage-cleared"));
};
