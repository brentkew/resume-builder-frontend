import { DESIGNS } from "./templateCounts";
/**
 * Website ↔ app links and product facts, in one place.
 *
 * The website (this project) only shows the product. Everything a visitor DOES — sign up, build a
 * resume, check a resume, pricing — happens in the app (resume-builder-admin).
 *
 *   VITE_APP_URL=http://localhost:5189   (dev, the app's Vite port)  → https://app.yourdomain.com (prod)
 *
 * The app's matching setting is VITE_MARKETING_URL (it points back to this website).
 */
export const APP_URL = (import.meta.env.VITE_APP_URL || "http://localhost:5189").replace(/\/+$/, "");

export const appUrl = (path = "/") => `${APP_URL}${path.startsWith("/") ? path : `/${path}`}`;

/** App pages. Public ones open without an account; the rest send a signed-out visitor to sign in first. */
export const APP_LINKS = {
  signIn: appUrl("/auth/sign-in"),
  signUp: appUrl("/auth/sign-up"),
  dashboard: appUrl("/dashboard"),
  documents: appUrl("/documents"),
  coverLetters: appUrl("/documents?type=cover-letters"),
  templates: appUrl("/templates"),
  linkedinAnalyzer: appUrl("/linkedin-analyzer"),
  savedJobs: appUrl("/saved-jobs"),
  pricing: appUrl("/pricing"),
  billing: appUrl("/billing"),
  resumeExamples: appUrl("/resume-examples"),

  // Public pages (no account needed). Terms, Privacy, Cookies, Withdrawal and Cancel also exist on
  // this website (/terms …) — these are the app's own copies, for things that happen inside the app.
  contact: appUrl("/contact"),
  terms: appUrl("/terms"),
  privacy: appUrl("/privacy"),
  cookies: appUrl("/cookies"),
  withdrawal: appUrl("/withdrawal"),
  cancel: appUrl("/cancel"),
};

/** Main call to action: new visitors start by creating a free account. */
export const START_URL = APP_LINKS.signUp;

/** Product facts shown on the website. Keep in step with the app's config. */
// Template numbers live in ./templateCounts.js — change them there.
export const PRODUCT = {
  name: "ResumePilot",
  resumeTemplates: DESIGNS.resume,
  coverLetterTemplates: DESIGNS.coverLetter,
};
