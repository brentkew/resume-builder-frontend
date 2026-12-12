import { PenLine } from "lucide-react";
import usePageTitle from "../../components/common/usePageTitle";
import PageHero from "../../components/site/PageHero";
import RelatedPages from "../../components/site/RelatedPages";
import { Marker } from "../../components/site/ui";
import BentoFeatures from "../Home/sections/BentoFeatures";
import RearrangeSectionsShowcase from "../Home/sections/RearrangeSectionsShowcase";
import LayoutCustomization from "../Home/sections/layoutCustomization";
import WorkflowFeatures from "../Home/sections/WorkflowFeatures";
import FinalCTA from "../Home/sections/FinalCTA";
import DesignControls from "../Features/sections/DesignControls";
import { TemplateFan } from "./visuals";

const ResumeBuilderPage = () => {
  usePageTitle("Resume builder");

  return (
    <>
      <PageHero
        crumbs={[{ label: "Features", to: "/features" }, { label: "Resume builder" }]}
        icon={PenLine}
        eyebrow="Resume builder"
        title={
          <>
            Write it once. <Marker>Make it look right.</Marker>
          </>
        }
        intro="Fill in your details with help from AI, pick a design and shape the page the way you want. Your resume updates as you type."
        secondary={{ to: "/templates", label: "See all templates" }}
        points={["Free to start", "Saves as you type", "PDF in A4 or US Letter"]}
        aside={<TemplateFan />}
      />
      <BentoFeatures index="01" />
      <RearrangeSectionsShowcase index="02" />
      <LayoutCustomization index="03" />
      <DesignControls index="04" className="bg-paper" />
      <WorkflowFeatures index="05" />
      <RelatedPages current="resume-builder" />
      <FinalCTA />
    </>
  );
};

export default ResumeBuilderPage;
