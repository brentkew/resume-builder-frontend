import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  LayoutTemplate,
  Sparkles,
  Target,
  WandSparkles,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */
const templates = [
  { name: "Modern", accent: "bg-blue-500", soft: "bg-blue-100" },
  { name: "Professional", accent: "bg-violet-500", soft: "bg-violet-100" },
  { name: "Minimal", accent: "bg-slate-700", soft: "bg-slate-200" },
];

const metrics = [
  { label: "Content quality", score: 80 },
  { label: "Job match", score: 91 },
  { label: "Keywords", score: 75 },
  { label: "Skills", score: 85 },
];

const resumeSections = [
  { title: "Experience", detail: "3 roles" },
  { title: "Education", detail: "B.Sc. Design" },
  { title: "Skills", detail: "12 skills" },
];

/* One colour theme per card, all from the same tonal scale */
const THEMES = {
  pink: {
    card: "from-white via-white to-pink-50/70 hover:border-pink-200 hover:shadow-pink-100/70 focus-within:ring-pink-300",
    icon: "bg-gradient-to-br from-pink-500 to-rose-500 text-white shadow-pink-200",
    badge: "border-pink-100 bg-pink-50 text-pink-700",
    link: "text-pink-600 group-hover:text-pink-700",
  },
  violet: {
    card: "from-white via-white to-violet-50/80 hover:border-violet-200 hover:shadow-violet-100/70 focus-within:ring-violet-300",
    icon: "bg-gradient-to-br from-violet-500 to-indigo-500 text-white shadow-violet-200",
    badge: "border-violet-100 bg-violet-50 text-violet-700",
    link: "text-violet-600 group-hover:text-violet-700",
  },
  blue: {
    card: "from-white via-white to-blue-50/80 hover:border-blue-200 hover:shadow-blue-100/70 focus-within:ring-blue-300",
    icon: "bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-blue-200",
    badge: "border-blue-100 bg-blue-50 text-blue-700",
    link: "text-blue-600 group-hover:text-blue-700",
  },
  amber: {
    card: "from-white via-white to-amber-50/80 hover:border-amber-200 hover:shadow-amber-100/70 focus-within:ring-amber-300",
    icon: "bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-amber-200",
    badge: "border-amber-100 bg-amber-50 text-amber-700",
    link: "text-amber-700 group-hover:text-amber-800",
  },
  emerald: {
    card: "from-white via-white to-emerald-50/80 hover:border-emerald-200 hover:shadow-emerald-100/70 focus-within:ring-emerald-300",
    icon: "bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-emerald-200",
    badge: "border-emerald-100 bg-emerald-50 text-emerald-700",
    link: "text-emerald-600 group-hover:text-emerald-700",
  },
};

/* ------------------------------------------------------------------ */
/* Reusable card shell                                                 */
/* - The whole card is clickable (stretched link), so hover = action   */
/* - Header / body / CTA are always in the same place on every card    */
/* ------------------------------------------------------------------ */
function FeatureCard({
  theme,
  icon: Icon,
  badge,
  title,
  description,
  to,
  cta,
  large = false,
  className = "",
  children,
}) {
  const t = THEMES[theme];

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br p-6 ring-offset-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-within:ring-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7 ${t.card} ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 ${t.icon}`}
        >
          <Icon size={22} />
        </span>

        {badge && (
          <span
            className={`rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${t.badge}`}
          >
            {badge}
          </span>
        )}
      </div>

      <h3
        className={`mt-5 font-extrabold tracking-tight text-slate-900 ${
          large ? "text-2xl sm:text-[28px]" : "text-xl"
        }`}
      >
        {title}
      </h3>

      <p
        className={`mt-2 text-[15px] leading-7 text-slate-600 ${
          large ? "max-w-md" : ""
        }`}
      >
        {description}
      </p>

      {/* visual preview (decorative) */}
      <div aria-hidden="true" className="mt-6 flex-1">
        {children}
      </div>

      <Link
        to={to}
        className={`mt-6 inline-flex items-center gap-2 text-sm font-bold transition-all after:absolute after:inset-0 after:content-[''] focus:outline-none ${t.link}`}
      >
        {cta}
        <ArrowRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>
    </article>
  );
}

/* Small white "app panel" used inside the cards */
function Panel({ className = "", children }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

/* Circular score indicator that reflects the real value */
function ScoreRing({ value }) {
  const r = 26;
  const c = 2 * Math.PI * r;

  return (
    <div className="relative h-[72px] w-[72px] shrink-0">
      <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
        <circle cx="32" cy="32" r={r} fill="none" strokeWidth="6" className="stroke-violet-100" />
        <circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (value / 100) * c}
          className="stroke-violet-600"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-base font-extrabold text-violet-700">
        {value}%
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */
const BentoFeatures = () => {
  return (
    <section
      aria-labelledby="bento-features-heading"
      className="section relative overflow-hidden bg-white"
    >
      {/* soft background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-24 h-80 w-80 rounded-full bg-pink-100/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl"
      />

      <div className="container relative">
        {/* Section heading */}
        <div className="section-header">
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-100 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-pink-600 shadow-sm shadow-pink-100/60">
            <Sparkles size={14} />
            Powerful resume tools
          </span>

          <h2 id="bento-features-heading" className="section-title mt-5">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-violet-600 bg-clip-text text-transparent">
              stand out.
            </span>
          </h2>

          <p className="section-description">
            Build a polished resume, sharpen your content, and check it against
            real job descriptions — all in one place.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12">
          {/* ---------- AI Resume Builder (large) ---------- */}
          <FeatureCard
            theme="pink"
            icon={Sparkles}
            badge="AI powered"
            title="AI Resume Builder"
            description="Turn your experience into a polished, professional resume. Organize your career story and make every section count."
            to="/resume-builder"
            cta="Build your resume"
            large
            className="md:col-span-6 lg:col-span-7"
          >
            <Panel>
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-50 px-2.5 py-1 text-[11px] font-bold text-pink-600">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-pink-500 motion-reduce:animate-none" />
                  Live editor
                </span>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-violet-500 text-sm font-bold text-white">
                  SM
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-extrabold text-slate-900">
                    Sarah Miller
                  </p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    <span className="rounded-md bg-pink-50 px-2 py-0.5 text-[11px] font-semibold text-pink-700">
                      Product Designer
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      4+ years
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
                {resumeSections.map((section, i) => (
                  <div
                    key={section.title}
                    className="rounded-xl border border-slate-100 bg-slate-50/80 p-2.5 transition-colors duration-300 group-hover:border-pink-100 group-hover:bg-pink-50/40 sm:p-3"
                    style={{ transitionDelay: `${i * 60}ms` }}
                  >
                    <p className="text-[11px] font-bold text-slate-700 sm:text-xs">
                      {section.title}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] text-slate-400 sm:text-[11px]">
                      {section.detail}
                    </p>
                    <div className="mt-2 h-1.5 w-full rounded-full bg-pink-200" />
                    <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-pink-100" />
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px]">
                <span className="text-slate-500">
                  Clean structure · Professional layout
                </span>
                <span className="flex items-center gap-1 font-semibold text-emerald-600">
                  <CheckCircle2 size={13} />
                  Auto-saved
                </span>
              </div>
            </Panel>
          </FeatureCard>

          {/* ---------- ATS Checker ---------- */}
          <FeatureCard
            theme="violet"
            icon={Target}
            badge="ATS analysis"
            title="ATS Resume Checker"
            description="See how well your resume matches a target job — keywords, skills, and content quality."
            to="/ats-checker"
            cta="Analyze your resume"
            className="md:col-span-6 lg:col-span-5"
          >
            <Panel className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Overall ATS score
                </p>
                <p className="mt-1 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold tracking-tight text-slate-900">
                    84
                  </span>
                  <span className="text-sm font-semibold text-slate-400">
                    /100
                  </span>
                </p>
                <p className="mt-1 text-xs font-semibold text-violet-600">
                  Strong match
                </p>
              </div>
              <ScoreRing value={84} />
            </Panel>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-slate-200/80 bg-white p-3"
                >
                  <div className="flex items-baseline justify-between gap-1">
                    <p className="truncate text-[11px] font-medium text-slate-500">
                      {metric.label}
                    </p>
                    <p className="text-sm font-bold text-slate-900">
                      {metric.score}%
                    </p>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-violet-50">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-400 to-violet-600"
                      style={{ width: `${metric.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-3 text-[11px] leading-4 text-slate-400">
              Illustrative scores — real results depend on your resume and the
              job description.
            </p>
          </FeatureCard>

          {/* ---------- Templates ---------- */}
          <FeatureCard
            theme="blue"
            icon={LayoutTemplate}
            title="Professional Templates"
            description="Pick a clean layout that suits your experience, industry, and goals."
            to="/templates"
            cta="Explore templates"
            className="md:col-span-3 lg:col-span-4"
          >
            <div className="flex h-full items-end gap-3 rounded-2xl bg-white/60 px-3 pt-4 ring-1 ring-blue-100/70">
              {templates.map((template, index) => (
                <div
                  key={template.name}
                  className={`flex-1 rounded-t-xl border border-b-0 border-slate-200 bg-white p-2.5 shadow-sm transition-transform duration-300 ${
                    index === 1
                      ? "h-36 group-hover:-translate-y-2"
                      : "h-28 group-hover:-translate-y-1"
                  }`}
                >
                  <div className={`h-2 w-3/5 rounded ${template.accent}`} />
                  <div className={`mt-2.5 h-1 w-full rounded ${template.soft}`} />
                  <div className="mt-1.5 h-1 w-4/5 rounded bg-slate-100" />
                  <div className="mt-1.5 h-1 w-2/3 rounded bg-slate-100" />
                  <p className="mt-3 truncate text-[10px] font-semibold text-slate-500">
                    {template.name}
                  </p>
                </div>
              ))}
            </div>
          </FeatureCard>

          {/* ---------- AI Writing ---------- */}
          <FeatureCard
            theme="amber"
            icon={WandSparkles}
            title="AI Writing Assistance"
            description="Rewrite vague bullet points into clear, specific achievements."
            to="/resume-builder"
            cta="Improve your wording"
            className="md:col-span-3 lg:col-span-4"
          >
            <Panel className="space-y-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Before
                </p>
                <p className="mt-1.5 rounded-lg bg-slate-50 p-2.5 text-xs leading-5 text-slate-500 line-through decoration-slate-300">
                  Worked on social media and marketing tasks.
                </p>
              </div>

              <div className="flex justify-center">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-sm">
                  <Sparkles size={13} />
                </span>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                  After
                </p>
                <p className="mt-1.5 rounded-lg border border-amber-100 bg-amber-50/70 p-2.5 text-xs font-medium leading-5 text-slate-700">
                  Led social media campaigns that grew engagement by{" "}
                  <span className="font-bold text-amber-700">35%</span>.
                </p>
              </div>
            </Panel>
          </FeatureCard>

          {/* ---------- Export ---------- */}
          <FeatureCard
            theme="emerald"
            icon={Download}
            title="Easy Export"
            description="Download a clean, professional PDF that's ready to send."
            to="/resume-builder"
            cta="Create & download"
            className="md:col-span-6 lg:col-span-4"
          >
            <Panel>
              <div className="flex items-center gap-3">
                <span className="relative flex h-12 w-10 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white shadow-sm">
                  <FileText size={18} className="text-slate-400" />
                  <span className="absolute -bottom-1.5 -right-2 rounded bg-rose-500 px-1 text-[9px] font-bold text-white">
                    PDF
                  </span>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-slate-800">
                    Sarah-Miller-Resume.pdf
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    1 page · A4 / Letter
                  </p>
                </div>
              </div>

              {/* progress */}
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-emerald-50">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-500" />
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                  <CheckCircle2 size={14} />
                  Ready to share
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-[11px] font-bold text-white shadow-sm shadow-emerald-200 transition-colors group-hover:bg-emerald-700">
                  <Download size={12} />
                  Download
                </span>
              </div>
            </Panel>
          </FeatureCard>
        </div>
      </div>
    </section>
  );
};

export default BentoFeatures;
