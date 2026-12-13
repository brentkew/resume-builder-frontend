import { CalendarClock, FileText, Mail, Wallet } from "lucide-react";

import { useLegal } from "../../config/legal";
import { APP_LINKS } from "../../config/site";
import LegalDocument, { LegalLink } from "./LegalDocument";
import { companyWithEmail } from "./legalText";

const highlightsFor = (legal) => [
  { icon: CalendarClock, title: "14 days", text: "You can withdraw within 14 days after you buy, without giving a reason." },
  {
    icon: Mail,
    title: "Just tell us",
    text: legal.contactEmail ? `A short email to ${legal.contactEmail} is enough. The form below is optional.` : "A short email or letter is enough. The form below is optional.",
  },
  { icon: Wallet, title: "Money back", text: "We refund you within 14 days, to the same payment method, free of charge." },
  { icon: FileText, title: "Print or save", text: "Use the Print button to keep a copy of this page and the form." },
];

/**
 * Right of withdrawal (/withdrawal) for consumers in the EU — based on the official EU/German model
 * withdrawal notice and form (Annex 1 + 2 to Art. 246a EGBGB), for services.
 * Same text as the app's /withdrawal — change both together. Have it reviewed before launch.
 */
const sectionsFor = (legal) => {
  const us = companyWithEmail(legal);

  return [
    {
      id: "right",
      title: "Right of withdrawal",
      body: [
        "If you are a consumer, you have the right to withdraw from this contract within 14 days without giving any reason.",
        "The withdrawal period will expire after 14 days from the day the contract is concluded (the day you buy Premium).",
        `To exercise the right of withdrawal, you must inform us (${us}) of your decision to withdraw from this contract by an unequivocal statement (for example a letter sent by post or an email). You may use the model withdrawal form below, but it is not obligatory.`,
        "To meet the withdrawal deadline, it is sufficient for you to send your message about using the right of withdrawal before the withdrawal period has expired.",
      ],
    },
    {
      id: "effects",
      title: "Effects of withdrawal",
      body: [
        "If you withdraw from this contract, we shall reimburse all payments received from you without undue delay and in any event not later than 14 days from the day on which we are informed about your decision to withdraw from this contract.",
        "We will carry out the reimbursement using the same means of payment as you used for the initial transaction, unless you have expressly agreed otherwise; in any event, you will not incur any fees as a result of the reimbursement.",
        "If you requested to begin the performance of the services during the withdrawal period, you shall pay us an amount which is in proportion to what has been provided until you have informed us of your withdrawal from this contract, in comparison with the full coverage of the contract.",
      ],
    },
    {
      id: "form",
      title: "Model withdrawal form",
      body: [
        "(Complete and return this form only if you wish to withdraw from the contract.)",
        { note: `To: ${us}` },
        {
          list: [
            "I/We (*) hereby give notice that I/We (*) withdraw from my/our (*) contract for the provision of the following service (*): Premium plan",
            "Ordered on (*): ____________________",
            "Name of consumer(s): ____________________",
            "Email address used for the account: ____________________",
            "Address of consumer(s): ____________________",
            "Signature of consumer(s) (only if this form is sent on paper): ____________________",
            "Date: ____________________",
          ],
        },
        "(*) Delete as appropriate.",
      ],
    },
    {
      id: "cancel-vs-withdraw",
      title: "Withdrawal or cancellation — what's the difference?",
      body: [
        {
          list: [
            "Withdrawal: within 14 days after buying, you undo the purchase and get your money back as described above.",
            <>
              Cancellation: at any time, you turn off auto-renew so you are not charged again. Premium stays active until the
              end of the period you paid for. Do it in <LegalLink to={APP_LINKS.billing}>Billing &amp; plan</LegalLink> or,
              without logging in, on our <LegalLink to="/cancel">Cancel contracts here</LegalLink> page.
            </>,
          ],
        },
      ],
    },
  ];
};

const WithdrawalPage = () => {
  const legal = useLegal();

  return (
    <LegalDocument
      title="Right of withdrawal"
      lastUpdated={legal.termsUpdated}
      intro="If you live in the EU and bought Premium as a consumer, you can change your mind within 14 days. Here is how it works, plus a form you can use."
      highlights={highlightsFor(legal)}
      sections={sectionsFor(legal)}
    />
  );
};

export default WithdrawalPage;
