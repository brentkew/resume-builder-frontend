import { ArrowRight, ClipboardList, FileText } from "lucide-react";
import atsInitial from "../../../../assets/images/resume-builder-modal-1.png";
import atsInput from "../../../../assets/images/resume-builder-modal-1.2.png";

import {
  FeatureList,
  SectionHeading,
  Screenshot,
  ShowcasePanel,
  StepLabel,
  TipNote,
} from "./shared";

export default function ATSCheckerStep01() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
      <div>
        <StepLabel number="01">Add job description</StepLabel>

        <SectionHeading
          eyebrow="Start with your target role"
          title="Start with the job you want."
          description="Add the job description you're targeting. ResumePilot uses it to understand the skills, experience, and keywords employers are looking for."
        />

        <FeatureList
          items={[
            "Open the ATS checker and add your target job.",
            "Paste the complete job posting.",
            "Save it to start your analysis.",
          ]}
        />
      </div>

      <ShowcasePanel
        icon={ClipboardList}
        title="Job description setup"
        badge="2 screens"
        color="pink"
      >
        <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
          <Screenshot
            src={atsInitial}
            alt="ATS checker screen with the add job description button"
            caption="1. Open the checker"
            aspect="aspect-[4/5]"
            color="pink"
          />

          {/* flow arrow between the two screens */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-[45%] z-10 hidden h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-gradient-to-br from-pink-500 to-violet-600 text-white shadow-lg sm:flex"
          >
            <ArrowRight size={16} />
          </span>

          <Screenshot
            src={atsInput}
            alt="Job description input modal with title and description fields"
            caption="2. Paste the job details"
            aspect="aspect-[4/5]"
            color="violet"
          />
        </div>

        <TipNote icon={FileText} color="pink">
          Your target job personalizes the entire analysis.
        </TipNote>
      </ShowcasePanel>
    </div>
  );
}
