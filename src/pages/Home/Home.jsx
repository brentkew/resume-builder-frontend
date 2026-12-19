import Hero from "./sections/Hero";
import BentoFeatures from "./sections/BentoFeatures";
import EuropeanTemplates from "./sections/EuropeanTemplates";
import CareerToolkit from "./sections/CareerToolkit";
import ATSCheckerShowcase from "./sections/ATSCheckerShowcase";
import CoverLetterShowcase from "./sections/CoverLetterShowcase";
import EverydayDetails from "./sections/EverydayDetails";
import HowItWorks from "./sections/HowItWorks";
import PlansSection from "./sections/PlansSection";
import FAQ from "./sections/FAQ";
import FinalCTA from "./sections/FinalCTA";
import RearrangeSections from "./sections/RearrangeSections";
import SectionStylesDemo from "../Features/sections/SectionStylesDemo";

// LayoutCustomization and WorkflowFeatures are on the Resume builder page.
// Not shown right now (kept for later):
//   TrustSection — its four points now live in the hero's facts row.
//   Testimonials — the quotes are samples; add real user reviews before showing it again.
//   TemplateGallery, SmartFeaturesGrid, CustomizationShowcase, ATSComparison, PricingPreview (old sample prices).

const Home = () => {
  return (
    <>
      <Hero />
      <BentoFeatures index="01" />
      <EuropeanTemplates index="02" />
      <SectionStylesDemo index="03" />
      <RearrangeSections index="04" />
      <CareerToolkit index="05" />
      <ATSCheckerShowcase index="06" />
      <CoverLetterShowcase index="07" />
      <EverydayDetails index="08" />
      <HowItWorks index="09" />
      <PlansSection index="10" />
      <FAQ index="11" />
      <FinalCTA />
    </>
  );
};

export default Home;
