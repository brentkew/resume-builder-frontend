import { ScanSearch } from "lucide-react";
import usePageTitle from "../../components/common/usePageTitle";
import PageHero from "../../components/site/PageHero";
import RelatedPages from "../../components/site/RelatedPages";
import { Marker } from "../../components/site/ui";
import ATSCheckerShowcase from "../Home/sections/ATSCheckerShowcase";
import CareerToolkit from "../Home/sections/CareerToolkit";
import FinalCTA from "../Home/sections/FinalCTA";
import { ScreenFrame } from "./visuals";
import { START_URL } from "../../config/site";
import resultsScreen from "../../assets/images/resume-builder-analys-result-2.png";

const ATSCheckerPage = () => {
  usePageTitle("ATS resume checker");

  return (
    <>
      <PageHero
        tone="white"
        crumbs={[{ label: "Features", to: "/features" }, { label: "ATS checker" }]}
        icon={ScanSearch}
        eyebrow="ATS resume checker"
        title={
          <>
            Read your resume the way <Marker>the job ad does.</Marker>
          </>
        }
        intro="Paste a real job ad. Get a score, see which keywords match and which are missing, and get clear fixes — before you apply."
        primary={{ to: START_URL, label: "Check my resume" }}
        points={["Works with any job ad", "Keyword match", "Part of Premium"]}
        aside={<ScreenFrame src={resultsScreen} alt="ATS checker results: overall score and score breakdown (example)" />}
      />
      <ATSCheckerShowcase index="01" />
      <CareerToolkit index="02" />
      <RelatedPages current="ats-checker" tone="white" />
      <FinalCTA />
    </>
  );
};

export default ATSCheckerPage;
