import { AlertCircle, BarChart3, CheckCircle2, Search } from "lucide-react";

import atsJobMatch from "../../../../assets/images/resume-builder-job-match-1.png";
import atsResults from "../../../../assets/images/resume-builder-analys-result-2.png";
import atsBreakdown from "../../../../assets/images/resume-builder-score-breakdown-3.png";

import {
  FeatureList,
  InfoRow,
  SectionHeading,
  Screenshot,
  ShowcasePanel,
  StepLabel,
} from "./shared";

export default function ATSCheckerStep03() {
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
      {/* LEFT: CONTENT (sticky on desktop so it stays beside the tall visual) */}
      <div className="lg:sticky lg:top-24">
        <StepLabel number="03">Review your results</StepLabel>

        <SectionHeading
          eyebrow="Understand your performance"
          title="See exactly where you stand."
          description="Get a clear overview of your job match, ATS score, content quality, and how each resume section performs."
        />

        <FeatureList
          items={[
            "Review your job match and ATS scores.",
            "Identify content gaps and potential issues.",
            "Explore a detailed section-by-section breakdown.",
          ]}
        />

        <div className="mt-8 rounded-2xl border border-slate-100 bg-slate-50/80 p-5">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
            What you&apos;ll discover
          </p>
          <div className="space-y-4">
            <InfoRow
              icon={CheckCircle2}
              title="Matched keywords"
              description="Relevant terms already found in your resume."
              color="green"
            />
            <InfoRow
              icon={Search}
              title="Missing keywords"
              description="Important job terms that may need attention."
              color="violet"
            />
            <InfoRow
              icon={AlertCircle}
              title="Content issues"
              description="Areas where your resume could be stronger."
              color="amber"
            />
          </div>
        </div>
      </div>

      {/* RIGHT: VISUAL */}
      <ShowcasePanel
        icon={BarChart3}
        title="Resume analysis"
        color="violet"
        badge={
          <span className="inline-flex items-center gap-1.5 text-emerald-600">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            Results ready
          </span>
        }
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* <Screenshot
            src={atsJobMatch}
            alt="Job match score comparing the resume with the job"
            caption="Job match score"
            aspect="aspect-[4/5]"
            color="pink"
          /> */}
          <Screenshot
            src={atsResults}
            alt="ATS analysis results overview"
            caption="Analysis overview"
            aspect="aspect-[4/5]"
            color="violet"
          />
        </div>

        <div className="mt-6 border-t border-white/80 pt-5">
          <Screenshot
            src={atsBreakdown}
            alt="Detailed ATS score breakdown per resume section"
            caption="Section-by-section score breakdown"
            maxWidth="max-w-xl"
            color="violet"
          />
        </div>
      </ShowcasePanel>
    </div>
  );
}
