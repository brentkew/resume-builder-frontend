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
import SectionStylesDemo from "../Features/sections/SectionStylesDemo";

// RearrangeSectionsShowcase, LayoutCustomization and WorkflowFeatures are on the Resume builder page.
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
      <CareerToolkit index="03" />
      <ATSCheckerShowcase index="04" />
      <CoverLetterShowcase index="05" />
      <EverydayDetails index="06" />
      <HowItWorks index="07" />
      <PlansSection index="08" />
      <FAQ index="09" />
      <FinalCTA />
    </>
  );
};

export default Home;
