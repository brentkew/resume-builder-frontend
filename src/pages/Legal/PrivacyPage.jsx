import { Ban, CreditCard, Download, Eye, Globe, Hand, Landmark, PenLine, Trash2, UserCheck } from "lucide-react";

import { useLegal } from "../../config/legal";
import LegalDocument, { LegalLink } from "./LegalDocument";
import { companyLine } from "./legalText";

const HIGHLIGHTS = [
  { icon: Globe, title: "Reading this site is private", text: "No analytics, no ad trackers, no account needed to browse." },
  { icon: Ban, title: "We never sell your data", text: "Your resumes are not used for advertising or sold to anyone." },
  { icon: CreditCard, title: "Cards stay with Stripe", text: "We only see the card brand, last 4 digits and expiry date." },
  { icon: UserCheck, title: "You're in control", text: "Access, correct, export or delete your data — just ask us." },
];

const contactNode = (legal) =>
  legal.contactEmail ? <LegalLink to={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</LegalLink> : "the contact page";

/**
 * Privacy Policy (/privacy). Same text as the app's /privacy (resume-builder-admin/src/pages/legal/privacyPage.jsx),
 * plus a section for this website — change both together. Have it reviewed before launch.
 */
const sectionsFor = (legal) => [
  {
    id: "controller",
    title: "Who is responsible",
    body: [
      <>
        {companyLine(legal)} is responsible for your personal data on this website and in the {legal.productName} app (the
        “controller” under the GDPR). Contact: {contactNode(legal)}.
      </>,
    ],
  },
  {
    id: "website",
    title: "Visiting this website",
    body: [
      "You can read this website without an account and without giving us any personal data.",
      {
        list: [
          "Server logs: like every website, our hosting provider receives technical data your browser sends (IP address, date and time, page requested, browser type). It is used only to deliver the pages and keep them secure, and deleted after a short time (legitimate interest, Art. 6(1)(f) GDPR).",
          "Company details: the legal pages load our company name and contact details from our own server. No personal data is sent with that request.",
          "No analytics, advertising or social-media trackers are used on this website. Links to LinkedIn, Instagram, X or GitHub are plain links; those services only receive data if you click them.",
        ],
      },
      <>
        Buttons like “Sign in” or “Create your resume” take you to our app. The rest of this policy describes what happens
        there.
      </>,
    ],
  },
  {
    id: "data",
    title: "What data the app collects",
    body: [
      "Here is everything we collect in the app, why we need it, where it is stored and how long we keep it:",
      {
        table: {
          head: ["Data", "Why we need it", "Stored by", "Kept for"],
          rows: [
            ["Account — name, email, login", "To create your account and sign you in", "Clerk (sign-in provider)", "As long as your account exists"],
            [
              "Resume content — work history, education, skills, contact details, optional photo",
              "To save, edit, show and download your resumes",
              "Us (our database)",
              "As long as your account exists",
            ],
            [
              "Billing — plan, payments, invoices",
              "To charge for Premium, send invoices, handle renewals and refunds",
              "Us + Stripe (card details only at Stripe)",
              "As tax law requires (Germany: up to 10 years)",
            ],
            ["Usage — resume count, tool uses per month", "To apply your plan's limits", "Us", "As long as your account exists"],
            ["Technical — IP address, browser, session", "To keep you signed in and the Service secure", "Us + Clerk", "A short time, unless needed for security"],
            ["Cancellation requests — name, email, contract, dates", "To process and confirm your cancellation", "Us", "As long as needed to prove the cancellation"],
          ],
        },
      },
      { note: "Card details are entered on Stripe's own page. We only ever see the card brand, the last 4 digits and the expiry date." },
    ],
  },
  {
    id: "use",
    title: "How we use your data",
    body: [
      {
        list: [
          "To provide the Service: save and show your resumes, create PDFs and run the tools you ask for (contract, Art. 6(1)(b) GDPR).",
          "To handle payments, invoices, renewals, cancellations and refunds (contract, and legal obligations such as tax and accounting rules, Art. 6(1)(c) GDPR).",
          "To keep the Service secure and working, and to prevent misuse (legitimate interest, Art. 6(1)(f) GDPR).",
          "To contact you about your account, payments or important changes (contract / legitimate interest).",
        ],
      },
      { note: "We do not sell your personal data and do not use your resume content for advertising." },
    ],
  },
  {
    id: "tools",
    title: "ATS check, LinkedIn analysis and AI tools",
    body: [
      {
        list: [
          "ATS check: your resume and the job description you paste are sent to our server to calculate the score. The result is kept in your browser for your session.",
          "LinkedIn analysis: the profile PDF or text you provide is analysed in your browser. It is not uploaded to our server.",
          "AI features (for example importing a resume from a PDF, or AI writing help): the relevant text is sent to an AI service provider (such as Google Gemini or OpenAI) only to produce the result you asked for.",
        ],
      },
    ],
  },
  {
    id: "public-links",
    title: "Public resume links",
    body: [
      "If you publish a resume, anyone with its link can see the resume content, including any contact details and photo you included.",
      { note: "You can turn the public link off at any time in the editor (Share → Public link) — the resume is private again straight away." },
    ],
  },
  {
    id: "sharing",
    title: "Service providers we share data with",
    body: [
      "We use trusted providers who process data on our behalf and only as needed for their service:",
      {
        list: [
          "Clerk — sign-in and account management.",
          "Stripe — payments, subscriptions, invoices and refunds.",
          "AI providers (such as Google or OpenAI) — only for AI features you use.",
          "Our hosting and database providers — to run this website and the app and store your data.",
        ],
      },
      "Some of these providers may process data outside the EU/EEA. Where that happens, we rely on appropriate safeguards such as the EU Standard Contractual Clauses or an adequacy decision.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies and local storage",
    body: [
      <>
        This website saves only two small notes in your browser and no cookies. The app uses cookies that are necessary for
        it to work — for example to keep you signed in (Clerk). We do not use advertising cookies. See our{" "}
        <LegalLink to="/cookies">Cookie Policy</LegalLink> for the full list.
      </>,
    ],
  },
  {
    id: "retention",
    title: "How long we keep data",
    body: [
      "The table under “What data the app collects” shows how long each type of data is kept. In short:",
      {
        list: [
          "When you delete your account, we delete your account and resume data — except records the law makes us keep.",
          "Payment and invoice records are kept as long as tax and accounting laws require (in Germany usually up to 10 years).",
          "Technical logs are kept only for a short time, unless needed to investigate misuse.",
        ],
      },
    ],
  },
  {
    id: "rights",
    title: "Your rights",
    body: [
      "Under the GDPR you have these rights — free of charge:",
      {
        cards: [
          { icon: Eye, title: "Access", text: "Get a copy of the personal data we hold about you." },
          { icon: PenLine, title: "Correct", text: "Have wrong or incomplete data fixed." },
          { icon: Trash2, title: "Delete", text: "Ask us to delete your account and data." },
          { icon: Download, title: "Export", text: "Receive your data in a common, portable format." },
          { icon: Hand, title: "Object or restrict", text: "Limit or object to how we use your data, or withdraw consent." },
          { icon: Landmark, title: "Complain", text: "Contact a data protection supervisory authority." },
        ],
      },
      {
        note: `To use any of these rights, ${
          legal.contactEmail ? `email ${legal.contactEmail} from your account email` : "contact us from your account email"
        }. We reply within one month.`,
      },
    ],
  },
  {
    id: "security",
    title: "Security",
    body: [
      "We use technical and organisational measures to protect your data, such as encrypted connections (HTTPS) and access controls. Card details are handled by Stripe and never stored on our servers.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: [
      "We may update this policy when the Service or the law changes. The date at the top shows the latest version. If a change is important, we will tell you.",
    ],
  },
];

const PrivacyPage = () => {
  const legal = useLegal();

  return (
    <LegalDocument
      title="Privacy Policy"
      lastUpdated={legal.privacyUpdated}
      intro={`What personal data ${legal.productName} collects, why we need it, who we share it with and the rights you have — explained in plain language.`}
      highlights={HIGHLIGHTS}
      sections={sectionsFor(legal)}
    />
  );
};

export default PrivacyPage;
