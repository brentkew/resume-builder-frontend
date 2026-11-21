import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Lightbulb,
  SearchCheck,
  Target,
  WandSparkles,
} from "lucide-react";

import atsKeywords from "../../../../assets/images/resume-builder-keywords-3.png";
import atsImprovements from "../../../../assets/images/resume-builder-improvements-4.png";

import {
  InfoRow,
  SectionHeading,
  Screenshot,
  ShowcasePanel,
  StepLabel,
} from "./shared";

function SubFeature({ eyebrow, title, description, color, children }) {
  const eyebrowColor = color === "violet" ? "text-violet-600" : "text-pink-600";

  return (
    <div>
      <p className={`text-[11px] font-bold uppercase tracking-[0.14em] ${eyebrowColor}`}>
        {eyebrow}
      </p>
      <h4 className="mt-2 text-xl font-extrabold leading-snug text-slate-900 sm:text-[22px]">
        {title}
      </h4>
      <p className="mt-2 text-[15px] leading-7 text-slate-600">{description}</p>
      <div className="mt-5 space-y-4 border-t border-slate-100 pt-5">
        {children}
      </div>
    </div>
  );
}

export default function ATSCheckerStep04() {
  return (
    <div>
      <div className="mb-10 max-w-xl">
        <StepLabel number="04">Improve your resume</StepLabel>
        <SectionHeading
          eyebrow="Make meaningful improvements"
          title="Turn insights into real improvements."
          description="Use your results to find missing keywords and make focused changes with AI-powered guidance."
        />
      </div>

      {/* KEYWORD ANALYSIS */}
      <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <ShowcasePanel
          icon={SearchCheck}
          title="Keyword analysis"
          badge="Insights"
          color="pink"
        >
          <Screenshot
            src={atsKeywords}
            alt="Keyword analysis showing matched and missing keywords"
            maxWidth="max-w-xl"
            color="pink"
          />
        </ShowcasePanel>

        <SubFeature
          eyebrow="Find the missing pieces"
          title="Know which keywords your resume is missing."
          description="See which relevant terms from the job description are already in your resume and which ones deserve attention."
          color="pink"
        >
          <InfoRow
            icon={CheckCircle2}
            title="Matched keywords"
            description="Relevant skills and terms already in your resume."
            color="green"
          />
          <InfoRow
            icon={AlertCircle}
            title="Missing keywords"
            description="Job requirements that may be missing."
            color="pink"
          />
          <InfoRow
            icon={Target}
            title="Better job alignment"
            description="Know where to focus when tailoring your resume."
            color="violet"
          />
        </SubFeature>
      </div>

      <div className="my-12 flex items-center gap-4" aria-hidden="true">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-200" />
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
          <WandSparkles size={16} />
        </span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-200" />
      </div>

      {/* AI SUGGESTIONS */}
      <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <SubFeature
          eyebrow="Your AI writing assistant"
          title="Get clear suggestions to strengthen your resume."
          description="Go beyond spotting problems. Get practical recommendations that improve your content and highlight your qualifications."
          color="violet"
        >
          <InfoRow
            icon={AlertTriangle}
            title="High-priority suggestions"
            description="Important changes that deserve your attention first."
            color="pink"
          />
          <InfoRow
            icon={Lightbulb}
            title="Content refinements"
            description="Better wording, clarity, and impact for your achievements."
            color="amber"
          />
          <InfoRow
            icon={WandSparkles}
            title="Section-based guidance"
            description="Recommendations for experience, skills, and more."
            color="violet"
          />
        </SubFeature>

        {/* Portrait screenshot: capped width so it isn't stretched tall */}
        <ShowcasePanel
          icon={WandSparkles}
          title="AI improvement suggestions"
          badge="AI powered"
          color="violet"
        >
          <Screenshot
            src={atsImprovements}
            alt="AI improvement suggestions grouped by priority"
            maxWidth="max-w-sm"
            color="violet"
          />
        </ShowcasePanel>
      </div>
    </div>
  );
}
