import { BriefcaseBusiness, LayoutTemplate, Mail, ScanSearch, Sparkles } from "lucide-react";
import { PRODUCT } from "../../../../config/site";

import corporateBlue from "../../../../assets/images/hero/corporate-blue.webp";
import mintExecutive from "../../../../assets/images/hero/mint-executive.webp";
import executiveSplit from "../../../../assets/images/hero/executive-split.webp";
import coreProfessional from "../../../../assets/images/hero/core-professional.webp";
import euroStudent from "../../../../assets/images/europe/euro-student.webp";
import { LOOKS } from "../../../../config/templateCounts";

/*
 * Hero showcase data. The templates are real (images from the app). Everything else — names,
 * scores, keywords, rewrites — is example content that matches the person on that template.
 */

export const HERO_TEMPLATES = [
  {
    id: "corporateBlue",
    name: "Corporate Blue",
    image: corporateBlue,
    accent: "#3370da",
    person: "Michelle Smith",
    role: "Key Account Manager",
    company: "Northwind",
    score: 86,
    found: "12 of 15",
    missing: "CRM, forecasting, B2B",
    before: "Responsible for managing key accounts.",
    after: "Grew 12 key accounts by 20% in 18 months through quarterly business reviews.",
  },
  {
    id: "mintExecutive",
    name: "Mint Executive",
    image: mintExecutive,
    accent: "#21a594",
    person: "Evan Sandoval",
    role: "Senior Software Engineer",
    company: "Lumen Pay",
    score: 91,
    found: "14 of 16",
    missing: "Kubernetes, gRPC",
    before: "Worked on backend services for payments.",
    after: "Cut checkout latency by 38% by rebuilding the order service in Go.",
  },
  {
    id: "executiveSplit",
    name: "Executive Split",
    image: executiveSplit,
    accent: "#006665",
    person: "Paul Walker",
    role: "Head of Business Development",
    company: "Brightline",
    score: 82,
    found: "11 of 14",
    missing: "SaaS, partnerships, ARR",
    before: "Helped the company find new partners.",
    after: "Signed 9 channel partners that now bring in 30% of new revenue.",
  },
  {
    id: "coreProfessional",
    name: "Core Professional",
    image: coreProfessional,
    accent: "#1f2933",
    person: "Whitney Dupree",
    role: "ICU Registered Nurse",
    company: "St. Mary's Hospital",
    score: 88,
    found: "13 of 15",
    missing: "Triage, EHR (Epic)",
    before: "Took care of patients in the ICU.",
    after: "Cared for 2–3 critical ICU patients per shift with zero medication errors in 2024.",
  },
];

/** The European student CV. Only in the hero: it has no matching cover letter yet, so the cover letter sections don't use it. */
const EURO_STUDENT = {
  id: "euroStudent",
  name: "Euro Student",
  image: euroStudent,
  accent: "#1f3fae",
  person: "Chiara Moretti",
  role: "Data Science Student",
  company: "Solvento Energy",
  score: 87,
  found: "12 of 14",
  missing: "Tableau, statistics",
  before: "Did an internship with data and reports.",
  after: "Built a Python model that predicts daily power use with a 4% error.",
};

/** Templates in the hero, in order: the first one shows when the page opens. */
export const HERO_STAGE_TEMPLATES = [EURO_STUDENT, ...HERO_TEMPLATES];

export const HERO_FEATURES = [
  {
    id: "design",
    icon: LayoutTemplate,
    title: "Pick a design",
    text: `${PRODUCT.resumeTemplates} designs, ${LOOKS.resume} ready-made looks. Switch anytime — your text stays exactly as it is.`,
  },
  {
    id: "write",
    icon: Sparkles,
    title: "Write it with AI",
    text: "Turn plain duties into results a recruiter remembers. You decide what to keep.",
  },
  {
    id: "check",
    icon: ScanSearch,
    title: "Check it against the job",
    text: "Paste the job ad and see your score and the keywords you're missing.",
  },
  {
    id: "letter",
    icon: Mail,
    title: "Add a matching cover letter",
    text: `${PRODUCT.coverLetterTemplates} letter designs in your colours, with your details filled in.`,
  },
  {
    id: "track",
    icon: BriefcaseBusiness,
    title: "Track every application",
    text: "Saved, applied, interview, offer — all your jobs in one list.",
  },
];

/** Seconds each feature stays on screen while the hero plays by itself. */
export const AUTOPLAY_SECONDS = 6;
