import { Gem } from "lucide-react";
import usePageTitle from "../../components/common/usePageTitle";
import PageHero from "../../components/site/PageHero";
import RelatedPages from "../../components/site/RelatedPages";
import { Marker } from "../../components/site/ui";
import PlansSection from "../Home/sections/PlansSection";
import FAQ from "../Home/sections/FAQ";
import FinalCTA from "../Home/sections/FinalCTA";
import { APP_LINKS } from "../../config/site";

const PricingPage = () => {
  usePageTitle("Plans & pricing");

  return (
    <>
      <PageHero
        crumbs={[{ label: "Pricing" }]}
        icon={Gem}
        eyebrow="Plans & pricing"
        title={
          <>
            Pick the plan that <Marker>fits your search.</Marker>
          </>
        }
        intro="Build and edit your resume for free. Premium adds all templates, the ATS checker, career tools and downloads — for when you start applying."
        secondary={{ to: APP_LINKS.pricing, label: "See prices in the app" }}
        points={["Free to start", "Upgrade only when you need it", "Live prices after sign-in"]}
      />
      <PlansSection index="01" />
      <FAQ index="02" />
      <RelatedPages current="pricing" tone="white" />
      <FinalCTA />
    </>
  );
};

export default PricingPage;
