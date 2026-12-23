import { Gem, LayoutTemplate, Mail, PenLine, Rocket, Route, ScanSearch } from "lucide-react";
import { PRODUCT } from "./site";
import { LOOKS } from "./templateCounts";

/*
 * The website's product pages — one place for the menu, footer, Features hub and "Keep exploring".
 * Each one is a real page (no "#section" links), so it can be shared, bookmarked and found in search.
 */
export const FEATURE_PAGES = [
  {
    id: "resume-builder",
    path: "/resume-builder",
    name: "Resume builder",
    icon: PenLine,
    title: "Resume builder",
    text: "Write with AI, design it your way and download a print-ready PDF.",
  },
  {
    id: "ats-checker",
    path: "/ats-checker",
    name: "ATS checker",
    icon: ScanSearch,
    title: "ATS resume checker",
    text: "Score your resume against a real job ad and see exactly what to fix.",
  },
  {
    id: "cover-letters",
    path: "/cover-letters",
    name: "Cover letters",
    icon: Mail,
    title: "Cover letters",
    text: `${LOOKS.coverLetter ? `${LOOKS.coverLetter} templates` : `${PRODUCT.coverLetterTemplates} designs`} that match your resume, with your details filled in.`,
  },
  {
    id: "career-tools",
    path: "/career-tools",
    name: "Career tools",
    icon: Rocket,
    title: "Career tools",
    text: "Tailor your resume to a job, check your LinkedIn and track every application.",
  },
  {
    id: "career-path",
    path: "/career-path",
    name: "Career Path",
    icon: Route,
    title: "Career Path",
    text: "Career paths that fit your resume, and a 6-week plan to reach the one you choose.",
  },
  {
    id: "templates",
    path: "/templates",
    name: "Templates",
    icon: LayoutTemplate,
    title: "Resume templates",
    text: `${LOOKS.resume} ATS-friendly templates from ${PRODUCT.resumeTemplates} designs, in one or two columns.`,
  },
  {
    id: "pricing",
    path: "/pricing",
    name: "Pricing",
    icon: Gem,
    title: "Plans & pricing",
    text: "Start free. Upgrade to Premium when you are ready to apply.",
  },
];

export const pageById = (id) => FEATURE_PAGES.find((page) => page.id === id);
