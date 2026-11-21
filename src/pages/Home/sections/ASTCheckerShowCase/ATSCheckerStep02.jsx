import { Loader2, Search } from "lucide-react";
import atsLoading from "../../../../assets/images/resume-builder-modal-1.3.png";

import {
  FeatureList,
  SectionHeading,
  Screenshot,
  ShowcasePanel,
  StepLabel,
  TipNote,
} from "./shared";

export default function ATSCheckerStep02() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
      {/* Text first on mobile, visual on the left on desktop (zig-zag) */}
      <div className="lg:order-2">
        <StepLabel number="02">Analyze your resume</StepLabel>

        <SectionHeading
          eyebrow="Let AI do the heavy lifting"
          title="Sit back while we compare."
          description="Once you save the job description, ResumePilot checks your resume against the target role and prepares a detailed report in seconds."
        />

        <FeatureList
          items={[
            "Checks resume content and structure.",
            "Compares your skills with the job requirements.",
            "Prepares your personalized analysis report.",
          ]}
        />
      </div>

      <ShowcasePanel
        icon={Loader2}
        title="Resume analysis"
        color="violet"
        className="lg:order-1"
        badge={
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-500" />
            Processing
          </span>
        }
      >
        <Screenshot
          src={atsLoading}
          alt="ResumePilot ATS analysis in progress"
          maxWidth="max-w-md"
          color="violet"
        />

        <TipNote icon={Search} color="violet">
          Your resume content and the job requirements are compared side by side.
        </TipNote>
      </ShowcasePanel>
    </div>
  );
}
