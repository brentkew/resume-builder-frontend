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
    accent: "#2563eb",
    person: "Inês Carvalho",
    role: "Senior Customer Success Manager",
    company: "Northwind",
    score: 86,
    found: "12 of 15",
    missing: "CRM, forecasting, churn",
    before: "Responsible for managing customer accounts.",
    after: "Kept 97% of 60 enterprise accounts and cut onboarding from 90 to 45 days.",
  },
  {
    id: "mintExecutive",
    name: "Mint Executive",
    image: mintExecutive,
    accent: "#d9541e",
    person: "Sanne de Vries",
    role: "Senior AI Engineer",
    company: "Lumen Pay",
    score: 91,
    found: "14 of 16",
    missing: "Vector search, Terraform",
    before: "Worked on an AI assistant for customer support.",
    after: "Led an AI assistant that handles 2M chats a month and solves 41% without an agent.",
  },
  {
    id: "executiveSplit",
    name: "Executive Split",
    image: executiveSplit,
    accent: "#353d54",
    person: "Zofia Kowalczyk",
    role: "Director of Growth Marketing",
    company: "Brightline",
    score: 82,
    found: "11 of 14",
    missing: "Attribution, brand, retention",
    before: "Helped the app get more users.",
    after: "Grew a fintech app from 300,000 to 4M users and cut cost per customer by 45%.",
  },
  {
    id: "coreProfessional",
    name: "Core Professional",
    image: coreProfessional,
    accent: "#2f3b48",
    person: "Rachel Morgan",
    role: "Operations Manager",
    company: "Halden Manufacturing",
    score: 88,
    found: "13 of 15",
    missing: "Six Sigma, forecasting",
    before: "Took care of daily plant operations.",
    after: "Cut cost per unit by 14% in two years and raised on-time delivery from 89% to 97%.",
  },
];

/** The European student CV. Only in the hero; the other pages start with the first of HERO_TEMPLATES. */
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
