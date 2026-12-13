import { Ban, Cookie, EyeOff, Settings2 } from "lucide-react";

import { useCookieDialog } from "../../components/cookies/CookieControls";
import { COOKIE_GROUPS, COOKIE_POLICY } from "../../config/cookies";
import { useLegal } from "../../config/legal";
import { APP_LINKS } from "../../config/site";
import LegalDocument, { LegalLink } from "./LegalDocument";

const HIGHLIGHTS = [
  { icon: Cookie, title: "Almost nothing saved", text: "Two small notes in your browser — no cookies just for reading." },
  { icon: Ban, title: "No advertising cookies", text: "We don't show ads and don't use ad or marketing cookies." },
  { icon: EyeOff, title: "No tracking", text: "No analytics, and we don't follow you around other websites." },
  { icon: Settings2, title: "You're in control", text: "See what's saved and clear it any time with the 🍪 button." },
];

/** Button inside the text that opens the cookies popup. */
const OpenPopup = ({ children }) => {
  const openCookies = useCookieDialog();
  return (
    <button type="button" onClick={openCookies} className="font-semibold text-brand underline-offset-4 hover:underline">
      {children}
    </button>
  );
};

/**
 * Cookie Policy (/cookies) for this website. Texts per group come from config/cookies.js (same as the 🍪 popup).
 * The app has its own list (resume-builder-admin/src/config/cookieConfig.js) on its own /cookies page.
 */
const sectionsFor = (legal) => {
  const groupSections = COOKIE_GROUPS.filter((group) => group.items.length).map((group) => ({
    id: `cookies-${group.id}`,
    title: group.title,
    body: [
      group.alwaysOn ? `${group.description} They are always on.` : group.description,
      {
        table: {
          head: ["What", "Why we use it", "Kept for", "Set by"],
          rows: group.items.map((item) => [item.title, item.purpose, item.duration, item.provider]),
        },
      },
    ],
  }));

  return [
    {
      id: "what",
      title: "What are cookies?",
      body: [
        COOKIE_POLICY.intro,
        "Besides cookies, websites can also use “local storage” and “session storage”. These work in a similar way: small notes saved in your browser. In this policy we call all of them “cookies”.",
      ],
    },
    {
      id: "promise",
      title: "Our promise",
      body: [
        { list: COOKIE_POLICY.promises },
        {
          note: "Because we only use what the website needs to work, we don't show a cookie banner asking for your consent. If we ever add other cookies (for example to measure visits), we will ask you first.",
        },
      ],
    },
    ...groupSections,
    {
      id: "app",
      title: "Cookies in the app",
      body: [
        `When you sign in or create a resume, you are using the ${legal.productName} app. It needs a few cookies of its own — for example to keep you signed in (Clerk), to remember your editor settings and, only at checkout, to protect your payment (Stripe). It doesn't use advertising or tracking cookies either.`,
        <>
          The app shows the full list on its own <LegalLink to={APP_LINKS.cookies}>Cookie Policy</LegalLink> and has its own
          🍪 button.
        </>,
      ],
    },
    {
      id: "control",
      title: "How to control cookies",
      body: [
        {
          list: [
            <>
              Click the 🍪 button at the bottom left of the page, or{" "}
              <OpenPopup>open the cookies window here</OpenPopup>, to see which notes are saved on your device right now.
            </>,
            "In that window, “Clear my saved choices” removes your saved choices on this website.",
            "You can also delete cookies and site data in your browser settings at any time.",
          ],
        },
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: [
        "We may update this policy when we change the website or the law changes. The date at the top shows the latest version. If a change is important, we will tell you.",
      ],
    },
    {
      id: "contact",
      title: "Questions",
      body: [
        <>
          If you have any questions about cookies,{" "}
          {legal.contactEmail ? (
            <>
              email us at <LegalLink to={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</LegalLink>
            </>
          ) : (
            <LegalLink to={APP_LINKS.contact}>contact us</LegalLink>
          )}
          . You can read more about how we handle your data in our <LegalLink to="/privacy">Privacy Policy</LegalLink>.
        </>,
      ],
    },
  ];
};

const CookiesPage = () => {
  const legal = useLegal();

  return (
    <LegalDocument
      title="Cookie Policy"
      lastUpdated={legal.cookiesUpdated}
      intro={`Which cookies ${legal.productName} uses, why we need them and how you can control them — explained in plain language.`}
      highlights={HIGHLIGHTS}
      sections={sectionsFor(legal)}
    />
  );
};

export default CookiesPage;
