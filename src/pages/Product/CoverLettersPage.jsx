import { Download, LayoutTemplate, Mail, UserRoundCheck } from "lucide-react";
import usePageTitle from "../../components/common/usePageTitle";
import PageHero from "../../components/site/PageHero";
import RelatedPages from "../../components/site/RelatedPages";
import { Marker, SectionHead, SectionOpener } from "../../components/site/ui";
import CoverLetterShowcase from "../Home/sections/CoverLetterShowcase";
import FinalCTA from "../Home/sections/FinalCTA";
import { PRODUCT } from "../../config/site";
import { LOOKS } from "../../config/templateCounts";

const STEPS = [
  {
    icon: LayoutTemplate,
    title: "Pick a letter design",
    text: `${LOOKS.coverLetter ? `${LOOKS.coverLetter} templates` : `${PRODUCT.coverLetterTemplates} designs`}, each made to sit next to one of your resume templates.`,
  },
  {
    icon: UserRoundCheck,
    title: "Your details are filled in",
    text: "Name, contact details, fonts and colour come straight from your resume.",
  },
  {
    icon: Download,
    title: "Write it and download",
    text: "Download a PDF in A4 or US Letter. Every letter is kept in Documents, one per job.",
  },
];

const LetterSteps = ({ index }) => (
  <section aria-labelledby="letter-steps-heading" className="bg-paper py-20 sm:py-24">
    <div className="container">
      <SectionOpener center index={index} label="How it works" icon={Mail} />
      <SectionHead
        center
        title={
          <span id="letter-steps-heading">
            A matching letter in <Marker>three steps.</Marker>
          </span>
        }
        className="relative z-0 mt-10 [&>h2]:mt-0"
      />
      <ol className="mt-12 grid gap-5 md:grid-cols-3">
        {STEPS.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className="rounded-3xl border border-line bg-white p-7">
            <div className="flex items-center justify-between">
              <span className="font-display text-[44px] font-semibold leading-none text-brand">{i + 1}</span>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Icon size={20} />
              </span>
            </div>
            <h3 className="mt-6 text-[18px] font-semibold !text-ink">{title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const CoverLettersPage = () => {
  usePageTitle("Cover letters");

  return (
    <>
      <PageHero
        crumbs={[{ label: "Features", to: "/features" }, { label: "Cover letters" }]}
        icon={Mail}
        eyebrow="Cover letters"
        title={
          <>
            Write the letter. <Marker>Keep the look.</Marker>
          </>
        }
        intro="Same fonts, same colour, your details already filled in. Write one letter per job and download it as a PDF, ready to attach."
        points={["Starts from your resume", "Same design", "PDF download"]}
      />
      <CoverLetterShowcase index="01" />
      <LetterSteps index="02" />
      <RelatedPages current="cover-letters" tone="white" />
      <FinalCTA />
    </>
  );
};

export default CoverLettersPage;
