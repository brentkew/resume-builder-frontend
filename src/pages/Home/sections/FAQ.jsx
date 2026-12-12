import { useState } from "react";
import { ArrowRight, MessageCircle, MessagesSquare, Plus } from "lucide-react";
import Link from "../../../components/common/SmartLink";
import { SectionHead, SectionOpener } from "../../../components/site/ui";
import { APP_LINKS, PRODUCT } from "../../../config/site";

const faqs = [
  {
    question: "What is ResumePilot?",
    answer:
      "ResumePilot is a resume builder with career tools built in. Write your resume and matching cover letter, check them against a job ad, tailor them with AI, analyze your LinkedIn profile, and track your applications — all in one place.",
  },
  {
    question: "Is it free to use?",
    answer:
      "Yes. You can create an account and build your resume for free. Premium unlocks every design and the AI career tools. Current prices are shown on the pricing page after you sign in, and you can cancel anytime.",
  },
  {
    question: "Are the resume templates ATS-friendly?",
    answer: `All ${PRODUCT.resumeTemplates} templates use clean, readable layouts that applicant tracking systems can parse. The ATS checker then scores your resume against a real job ad and shows what to fix. No tool can guarantee a specific ATS result.`,
  },
  {
    question: "Can I download my resume as a PDF?",
    answer:
      "Yes. Download a print-ready PDF in A4 or US Letter size, or plain text for online application forms. You can also share your resume as a web link.",
  },
  {
    question: "Can I import my existing resume?",
    answer:
      "Yes. Upload your current resume as a PDF and AI fills in your sections, so you can switch to a new design in minutes instead of typing everything again.",
  },
  {
    question: "How does AI help me?",
    answer:
      "AI can improve individual bullet points, tailor your whole resume to one job ad, and import an old resume. You always see the suggestion first and decide what to keep — please check it for accuracy.",
  },
  {
    question: "Can I write cover letters too?",
    answer: `Yes. Choose from ${PRODUCT.coverLetterTemplates} cover letter designs that match your resume. Your details are filled in from your resume, and you can download the letter as PDF.`,
  },
  {
    question: "Can I search for jobs on ResumePilot?",
    answer:
      "Job search is coming soon. Today you can already save the jobs you find elsewhere in the job tracker and follow each application from saved to offer.",
  },
];

const FAQ = ({ index = "10" }) => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 bg-paper py-20 sm:py-24">
      <div className="container">
        <SectionOpener index={index} label="Questions" icon={MessagesSquare} />

        <div className="mt-10 grid items-start gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          {/* left: heading + contact */}
          <div className="lg:sticky lg:top-28">
            <SectionHead
              title={
                <span id="faq-heading">
                  Good{" "}
                  <span className="relative inline-block">
                    <span aria-hidden="true" className="absolute -left-1 -right-1.5 bottom-[0.06em] -z-10 h-[0.32em] -rotate-1 rounded-[3px] bg-marker/90" />
                    questions.
                  </span>
                </span>
              }
              intro={`What people usually ask before they build their first resume with ${PRODUCT.name}.`}
              className="relative z-0 [&>h2]:mt-0"
            />

            <div className="mt-9 rounded-2xl bg-white p-6 ring-1 ring-line">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <MessageCircle size={19} />
              </span>
              <p className="mt-4 text-[16px] font-semibold text-ink">Still have a question?</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">Send it to us on the contact page.</p>
              <Link
                to={APP_LINKS.contact}
                className="group mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand hover:text-brand-dark"
              >
                Contact us
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* right: accordion */}
          <div className="border-t border-line">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const id = `faq-${index}`;

              return (
                <div key={faq.question} className="border-b border-line">
                  <h3 className="!m-0">
                    <button
                      type="button"
                      id={`${id}-button`}
                      aria-expanded={isOpen}
                      aria-controls={`${id}-panel`}
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                      className="group flex w-full items-center gap-5 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:py-6"
                    >
                      <span className="w-7 shrink-0 text-[13px] font-semibold tabular-nums text-ink-soft">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className={`flex-1 text-[16px] font-semibold leading-snug transition-colors sm:text-[17px] ${isOpen ? "text-ink" : "text-ink group-hover:text-brand"}`}>
                        {faq.question}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          isOpen ? "rotate-45 bg-ink text-white" : "bg-white text-ink ring-1 ring-line group-hover:bg-paper-deep"
                        }`}
                      >
                        <Plus size={16} />
                      </span>
                    </button>
                  </h3>

                  {/* grid-rows trick: animates the height open and closed */}
                  <div
                    id={`${id}-panel`}
                    role="region"
                    aria-labelledby={`${id}-button`}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pl-12 pr-12 text-[15px] leading-relaxed text-ink-soft">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
