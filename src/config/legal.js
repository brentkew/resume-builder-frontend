import { useEffect, useState } from "react";
import { PRODUCT } from "./site";

/**
 * Company details for the legal pages (Terms, Privacy, Cookies, Withdrawal, Cancel).
 *
 * One owner, nothing to keep in sync: the values are edited in the app under
 * Super Admin → Settings → Company & legal and come from the API (GET /settings/public),
 * exactly like the app's own legal pages.
 *
 *   VITE_API_URL=http://localhost:5001/api/v1   (dev)  → https://api.yourdomain.com/api/v1 (prod)
 *
 * The API only answers browsers it knows: add this website's address to CORS_ORIGINS in
 * resume-builder-api/.env (e.g. CORS_ORIGINS=http://127.0.0.1:5173,http://localhost:5173).
 *
 * Values are cached in localStorage, so a repeat visit shows them straight away and refreshes
 * them in the background. FALLBACK is only shown if the API cannot be reached on a first visit.
 */
export const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5001/api/v1").replace(/\/+$/, "");

export const SETTINGS_CACHE_KEY = "site-settings:v1";

const FALLBACK = {
  productName: PRODUCT.name,
  companyName: PRODUCT.name,
  companyAddress: "",
  contactEmail: "",
  supportResponseTime: "1–2 business days",
  country: "Germany",
  termsUpdated: "",
  privacyUpdated: "",
  cookiesUpdated: "",
};

// API setting key → name used on the website.
const KEYS = {
  productName: "legalProductName",
  companyName: "legalCompanyName",
  companyAddress: "legalCompanyAddress",
  contactEmail: "legalContactEmail",
  supportResponseTime: "legalSupportResponseTime",
  country: "legalCountry",
  termsUpdated: "legalTermsUpdated",
  privacyUpdated: "legalPrivacyUpdated",
  cookiesUpdated: "legalCookiesUpdated",
};

const fromSettings = (values = {}) =>
  Object.fromEntries(Object.entries(KEYS).map(([name, key]) => [name, values[key] || FALLBACK[name]]));

const readCache = () => {
  try {
    const cached = JSON.parse(localStorage.getItem(SETTINGS_CACHE_KEY));
    return cached && typeof cached === "object" ? cached : null;
  } catch {
    return null;
  }
};

let current = readCache() ? fromSettings(readCache()) : null;
let request = null;
const listeners = new Set();

const load = () => {
  if (!request) {
    request = fetch(`${API_URL}/settings/public`, { headers: { Accept: "application/json" } })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((body) => {
        const values = body?.values || body?.data?.values || {};
        // Only the legal keys are kept on this website.
        const legalOnly = Object.fromEntries(Object.values(KEYS).filter((k) => k in values).map((k) => [k, values[k]]));
        try {
          localStorage.setItem(SETTINGS_CACHE_KEY, JSON.stringify(legalOnly));
        } catch {
          /* private mode: values still work for this visit */
        }
        current = fromSettings(legalOnly);
      })
      .catch(() => {
        current = current || fromSettings();
      })
      .finally(() => listeners.forEach((notify) => notify(current)));
  }
  return request;
};

/** Company details for the legal pages. `ready` is false only on a first visit while they load. */
export const useLegal = () => {
  const [legal, setLegal] = useState(current);

  useEffect(() => {
    listeners.add(setLegal);
    load();
    return () => listeners.delete(setLegal);
  }, []);

  return { ...(legal || fromSettings()), ready: Boolean(legal) };
};
