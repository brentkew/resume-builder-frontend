import {
  BarChart3,
  Download,
  Eye,
  HeartHandshake,
  History,
  LayoutTemplate,
  PenLine,
  ScanSearch,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  SpellCheck,
  WandSparkles,
} from "lucide-react";
import { PRODUCT } from "../../config/site";
import { DESIGNS, LOOKS } from "../../config/templateCounts";

/*
 * Text of the About page. Only features that exist in the app (list:
 * resume-builder-api/docs/MARKETING_FEATURES.md). Template numbers come from config/templateCounts.js.
 */

/** Real template images in the hero (public/resume-templates, made by scripts/sync-templates.py). */
export const HERO_TEMPLATES = ["harbor", "mulberry", "verse"].map((id) => `/resume-templates/${id}.webp`);

export const NUMBERS = [
  { value: LOOKS.resume, label: "Resume templates", text: `From ${DESIGNS.resume} designs` },
  { value: LOOKS.coverLetter, label: "Cover letter templates", text: "Made to match your resume" },
  { value: "18", label: "Resume sections", text: "From experience to volunteering" },
  { value: "40+", label: "Fonts", text: "Classic, modern and monospace" },
];

export const STORY = [
  "Most people are good at their work and unsure how to write about it. Then the formatting starts: a line moves, a page breaks, and an evening is gone.",
  `${PRODUCT.name} takes care of that part. You add your experience, choose a design and see the finished page while you type. When a job ad comes along, you can check your resume against it and fix what's missing.`,
  "It is made for every kind of work: nurses and teachers, designers and engineers, students writing their first resume and managers writing their tenth.",
];

/** What the app does, in the order people use it. */
export const STEPS = [
  {
    icon: LayoutTemplate,
    title: "Design",
    text: "Pick a template, then change colours, fonts, spacing and columns.",
    items: ["Switch templates without retyping", "A style of its own for every section", "Photo, icons and footer"],
    link: { to: "/templates", label: "See the templates" },
  },
  {
    icon: PenLine,
    title: "Write",
    text: "Add your experience and see the finished page while you type.",
    items: ["Import your old resume with AI", "Drag sections into any order", "Example resumes to learn from"],
    link: { to: "/resume-builder", label: "About the builder" },
  },
  {
    icon: ScanSearch,
    title: "Check",
    text: "Compare your resume with a real job ad before you send it.",
    items: ["Score and missing keywords", "Spelling and grammar", "AI suggestions for one specific job"],
    link: { to: "/ats-checker", label: "About the ATS checker" },
  },
  {
    icon: Send,
    title: "Apply",
    text: "Send a PDF or a link, with a letter in the same design.",
    items: ["Matching cover letters", "LinkedIn profile analyzer", "One list for all your applications"],
    link: { to: "/career-tools", label: "See the career tools" },
  },
];

export const WHATS_NEW = [
  {
    icon: SlidersHorizontal,
    title: "Section styles",
    text: "Show skills as tags, bars or a grid, and experience as a timeline. Every section has its own choices.",
  },
  {
    icon: History,
    title: "Undo and version history",
    text: "Step back through your changes, or restore the version you had last week.",
  },
  {
    icon: SpellCheck,
    title: "Spelling and grammar check",
    text: "Mistakes are marked on the resume itself, with a suggestion next to each one.",
  },
  {
    icon: BarChart3,
    title: "Share-link stats",
    text: "Share your resume as a link and see how often it was opened and downloaded.",
  },
];

export const PRINCIPLES = [
  {
    icon: Eye,
    title: "What you see is what you send",
    text: "The page in the editor is the page in your PDF. No surprises after the download.",
  },
  {
    icon: WandSparkles,
    title: "AI suggests, you decide",
    text: "When you tailor your resume to a job, you see each suggestion first and choose what to use.",
  },
  {
    icon: HeartHandshake,
    title: "Honest about results",
    text: "A clear resume helps, but no tool can promise an interview. We show what to improve and why.",
  },
  {
    icon: ShieldCheck,
    title: "Private until you share it",
    text: "Your public link is off until you turn it on, and you can turn it off again anytime.",
  },
  {
    icon: Download,
    title: "Start for free",
    text: "Build and edit your resume first. Upgrade only when you are ready to apply.",
  },
];
