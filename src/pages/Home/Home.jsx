import Hero from "./sections/Hero";
import BentoFeatures from "./sections/BentoFeatures";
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
      <SectionStylesDemo index="02" />
      <RearrangeSections index="03" />
      <CareerToolkit index="04" />
      <ATSCheckerShowcase index="05" />
      <CoverLetterShowcase index="06" />
      <EverydayDetails index="07" />
      <HowItWorks index="08" />
      <PlansSection index="09" />
      <FAQ index="10" />
      <FinalCTA />
    </>
  );
};

export default Home;
