import Hero from "./sections/Hero";
import BentoFeatures from "./sections/BentoFeatures";
import CareerToolkit from "./sections/CareerToolkit";
import ATSCheckerShowcase from "./sections/ATSCheckerShowcase";
import CoverLetterShowcase from "./sections/CoverLetterShowcase";
import RearrangeSectionsShowcase from "./sections/RearrangeSectionsShowcase";
import LayoutCustomization from "./sections/layoutCustomization";
import WorkflowFeatures from "./sections/WorkflowFeatures";
import HowItWorks from "./sections/HowItWorks";
import PlansSection from "./sections/PlansSection";
import FAQ from "./sections/FAQ";
import FinalCTA from "./sections/FinalCTA";

// Not shown right now (kept for later):
//   TrustSection — its four points now live in the hero's facts row.
//   Testimonials — the quotes are samples; add real user reviews before showing it again.
//   TemplateGallery, SmartFeaturesGrid, CustomizationShowcase, ATSComparison, PricingPreview (old sample prices).

const Home = () => {
  return (
    <>
      <Hero />
      <BentoFeatures />
      <CareerToolkit />
      <ATSCheckerShowcase />
      <CoverLetterShowcase />
      <WorkflowFeatures />
      <RearrangeSectionsShowcase />
      <LayoutCustomization />
      <HowItWorks />
      <PlansSection />
      <FAQ />
      <FinalCTA />
    </>
  );
};

export default Home;
