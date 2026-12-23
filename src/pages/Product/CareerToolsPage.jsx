import { BriefcaseBusiness, Rocket, Route, ScanSearch, Search, UserRoundSearch, WandSparkles } from "lucide-react";
import usePageTitle from "../../components/common/usePageTitle";
import PageHero from "../../components/site/PageHero";
import RelatedPages from "../../components/site/RelatedPages";
import { Marker } from "../../components/site/ui";
import CareerToolkit from "../Home/sections/CareerToolkit";
import ATSCheckerShowcase from "../Home/sections/ATSCheckerShowcase";
import FinalCTA from "../Home/sections/FinalCTA";
import { ListCard } from "./visuals";

const TOOLS = [
  { icon: ScanSearch, name: "ATS checker", text: "Score your resume against a job ad." },
  { icon: WandSparkles, name: "Tailor to a job", text: "AI rewrites your resume for one job." },
  { icon: UserRoundSearch, name: "LinkedIn analyzer", text: "Score your profile, get clear fixes." },
  { icon: Route, name: "Career Path", text: "Paths that fit your resume, plus a 6-week plan." },
  { icon: BriefcaseBusiness, name: "Job tracker", text: "Every application in one place." },
  { icon: Search, name: "Find jobs", text: "Search jobs that fit your resume.", soon: true },
];

const CareerToolsPage = () => {
  usePageTitle("Career tools");

  return (
    <>
      <PageHero
        crumbs={[{ label: "Features", to: "/features" }, { label: "Career tools" }]}
        icon={Rocket}
        eyebrow="Career tools"
        title={
          <>
            From a good resume <Marker>to the interview.</Marker>
          </>
        }
        intro="Check your resume against the job, tailor it in one click, improve your LinkedIn profile and keep every application in one list."
        points={["One account", "Works with your resume", "Part of Premium"]}
        aside={<ListCard title="In your account" items={TOOLS} />}
      />
      <CareerToolkit index="01" />
      <ATSCheckerShowcase index="02" />
      <RelatedPages current="career-tools" tone="white" />
      <FinalCTA />
    </>
  );
};

export default CareerToolsPage;
