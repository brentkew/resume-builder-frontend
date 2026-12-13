import { BadgeCheck, CalendarX2, CreditCard, FileText } from "lucide-react";

import { useLegal } from "../../config/legal";
import { APP_LINKS } from "../../config/site";
import LegalDocument, { LegalLink } from "./LegalDocument";
import { companyLine } from "./legalText";

const HIGHLIGHTS = [
  { icon: FileText, title: "Your resumes are yours", text: "We only use your content to run the Service for you." },
  { icon: CreditCard, title: "Clear pricing", text: "You see the price and any offer before you pay. Stripe handles payments." },
  { icon: CalendarX2, title: "Cancel anytime", text: "Turn off auto-renew in one click. Premium stays until your paid period ends." },
  { icon: BadgeCheck, title: "Suggestions, not promises", text: "ATS and AI results help you improve — they don't guarantee a job." },
];

/**
 * Terms of Service (/terms). Same text as the app's /terms (resume-builder-admin/src/pages/legal/termsPage.jsx)
 * — change both together. Template based on how the product works: have it reviewed before launch.
 */
const sectionsFor = (legal) => [
  {
    id: "agreement",
    title: "Agreement",
    body: [
      `These Terms of Service ("Terms") govern your use of ${legal.productName} — this website and the ${legal.productName} app (together the "Service") — provided by ${companyLine(legal)} ("we", "us"). By creating an account or using the Service you agree to these Terms. If you do not agree, please do not use the Service.`,
    ],
  },
  {
    id: "account",
    title: "Your account",
    body: [
      "You need an account to use the app. You must give accurate information and keep your login secure. You are responsible for everything done with your account.",
      "You must be at least 16 years old (or the minimum age required in your country) to create an account.",
      "We may suspend or close accounts that break these Terms, misuse the Service or put other users or the Service at risk.",
    ],
  },
  {
    id: "service",
    title: "What the Service does",
    body: [
      "The Service helps you create, edit, design and download resumes and cover letters, and offers career tools such as an ATS resume check, a LinkedIn profile analysis, AI writing help and resume import from PDF.",
      "Results from the ATS check, LinkedIn analysis and AI tools are suggestions based on automated rules or AI. They do not guarantee interviews, job offers or how any employer or system will judge your resume. Always review content before you use it.",
      "This website describes the Service. Screenshots and examples on it are illustrations; what you can use depends on your plan, as shown on the pricing page.",
    ],
  },
  {
    id: "plans",
    title: "Plans and payments",
    body: [
      <>
        The Service has a Free plan and a paid Premium plan. Features and limits of each plan are shown on the{" "}
        <LegalLink to="/pricing">pricing page</LegalLink> and in your Billing &amp; plan page in the app.
      </>,
      {
        list: [
          "Premium is sold for a billing period (for example 1, 3, 6 or 12 months) and renews automatically at the end of each period until you turn auto-renew off.",
          "Payments are processed by Stripe. Prices are shown before you pay, including any discount and how long it applies (for example, an offer for the first payment only).",
          <>
            You can turn auto-renew off at any time in Billing &amp; plan, or without logging in on our{" "}
            <LegalLink to="/cancel">“Cancel contracts here”</LegalLink> page. Premium then stays active until the end of the
            period you already paid for, and you are not charged again.
          </>,
          "If a renewal payment fails, we and Stripe may retry it. If it still cannot be collected, Premium ends and your account returns to the Free plan.",
          "We may change prices for future billing periods. We will tell you in advance; a change never affects a period you already paid for.",
        ],
      },
    ],
  },
  {
    id: "refunds",
    title: "Cancellation and refunds",
    body: [
      { note: "You can turn off auto-renew at any time — you won't be charged again, and Premium stays active until the end of the period you paid for." },
      "Payments already made are generally not refunded for the remaining time of a period, except where the law requires it or we decide otherwise in an individual case.",
      <>
        If you are a consumer in the EU, you have a legal right of withdrawal within 14 days of purchase. The full withdrawal
        notice and a model withdrawal form are on our <LegalLink to="/withdrawal">Right of withdrawal</LegalLink> page.
      </>,
    ],
  },
  {
    id: "content",
    title: "Your content",
    body: [
      "Your resumes and everything you enter remain yours. You give us the permission we need to store, process and display your content only to run the Service for you (for example, to save it, create PDFs, run the checks you ask for, or show a resume you choose to publish).",
      { note: "If you publish a resume with a public link, anyone who has the link can view it until you turn the link off." },
      "You are responsible for your content. Do not upload content that is unlawful, infringes other people's rights, or contains other people's personal data without permission.",
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: [
      {
        list: [
          "Do not misuse the Service, try to break or overload it, or access it in ways we did not provide.",
          "Do not use the Service to create false or misleading documents meant to deceive employers or others.",
          "Do not copy, resell or reverse-engineer the Service or its templates, except where the law allows it.",
        ],
      },
    ],
  },
  {
    id: "availability",
    title: "Availability and changes",
    body: [
      "We work to keep the Service available and your data safe, but we cannot promise it will always be available or error-free. We may change, add or remove features. If we remove a paid feature you rely on during a paid period, we will try to offer a fair solution.",
      "Please keep your own copy (for example a downloaded PDF) of important resumes.",
    ],
  },
  {
    id: "liability",
    title: "Liability",
    body: [
      "We are liable without limitation for intent and gross negligence, for injury to life, body or health, and where mandatory law (such as product liability law) requires it.",
      "For slight negligence we are only liable if we breach an essential contractual obligation, and then only for typical, foreseeable damage. Otherwise our liability for slight negligence is excluded.",
    ],
  },
  {
    id: "ending",
    title: "Ending your account",
    body: [
      <>
        You can stop using the Service at any time. To delete your account and data,{" "}
        {legal.contactEmail ? (
          <>
            email us at <LegalLink to={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</LegalLink>
          </>
        ) : (
          <LegalLink to={APP_LINKS.contact}>contact us</LegalLink>
        )}
        . If you have an active paid plan, turn off auto-renew first.
      </>,
    ],
  },
  {
    id: "changes",
    title: "Changes to these Terms",
    body: [
      "We may update these Terms. If a change is important, we will tell you before it takes effect (for example by email or in the app). If you keep using the Service after the change takes effect, the new Terms apply.",
    ],
  },
  {
    id: "law",
    title: "Governing law",
    body: [
      `These Terms are governed by the laws of ${legal.country}. If you are a consumer, you also keep the protection of the mandatory laws of the country where you live.`,
    ],
  },
];

const TermsPage = () => {
  const legal = useLegal();

  return (
    <LegalDocument
      title="Terms of Service"
      lastUpdated={legal.termsUpdated}
      intro={`The rules for using ${legal.productName} — your account, Premium subscriptions, renewals, cancellations and your content — written to be as clear as possible.`}
      highlights={HIGHLIGHTS}
      sections={sectionsFor(legal)}
    />
  );
};

export default TermsPage;
