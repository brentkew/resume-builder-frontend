import { Link } from "react-router-dom";
import {
  ArrowRight,
  Download,
  LayoutTemplate,
  Sparkles,
  Check,
  ArrowUpRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Choose Your Template",
    description:
      "Start with a professionally designed template that matches your career, experience, and personal style.",
    icon: LayoutTemplate,
    label: "DESIGN",
    color: "text-blue-400",
    iconBg: "bg-blue-500/10",
    iconBorder: "border-blue-400/20",
    line: "from-blue-500",
  },
  {
    number: "02",
    title: "Create with AI",
    description:
      "Add your experience and let AI help you write stronger descriptions that highlight your skills and achievements.",
    icon: Sparkles,
    label: "BUILD",
    color: "text-cyan-400",
    iconBg: "bg-cyan-500/10",
    iconBorder: "border-cyan-400/20",
    line: "via-cyan-400",
  },
  {
    number: "03",
    title: "Download & Apply",
    description:
      "Review your finished resume, export your document, and confidently take the next step in your career.",
    icon: Download,
    label: "LAUNCH",
    color: "text-indigo-400",
    iconBg: "bg-indigo-500/10",
    iconBorder: "border-indigo-400/20",
    line: "to-indigo-400",
  },
];

const HowItWorks = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#090E19] py-20 sm:py-24 lg:py-28">

      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[420px] w-[800px] -translate-x-1/2 rounded-full bg-blue-600/[0.07] blur-[140px]" />

        <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-indigo-500/[0.06] blur-[120px]" />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      </div>

      <div className="container relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* HEADER */}
        <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-16">

          <div className="inline-flex items-center gap-2.5 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-4 py-2">
            <Sparkles size={14} className="text-cyan-400" />
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-200 sm:text-xs">
              How it works
            </span>
          </div>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[44px]">
            Build your resume in
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              three simple steps.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
            Everything you need to create a professional resume, showcase your
            strengths, and get ready for your next opportunity.
          </p>
        </div>

        {/* STEPS */}
        <div className="relative mx-auto max-w-6xl">

          {/* PROGRESS LINE */}
          <div className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-[29px] hidden md:block">
            <div className="h-px bg-gradient-to-r from-blue-500/50 via-cyan-400/40 to-indigo-400/50" />
          </div>

          <div className="grid gap-5 md:grid-cols-3 md:gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101827] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/25 hover:bg-[#131F31] sm:p-7"
                >
                  {/* Subtle card highlight */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.13] to-transparent" />

                  {/* TOP */}
                  <div className="relative flex items-center justify-between">

                    <div className={`flex h-[58px] w-[58px] items-center justify-center rounded-2xl border ${step.iconBorder} ${step.iconBg} transition-transform duration-300 group-hover:scale-105`}>
                      <Icon size={25} strokeWidth={1.8} className={step.color} />
                    </div>

                    <span className="text-[42px] font-extrabold leading-none tracking-tight text-white/[0.07] transition-colors duration-300 group-hover:text-white/[0.12]">
                      {step.number}
                    </span>
                  </div>

                  {/* STEP LABEL */}
                  <div className="mt-8 flex items-center gap-2">
                    <span className={`h-1.5 w-1.5 rounded-full bg-current ${step.color}`} />
                    <span className={`text-[10px] font-bold tracking-[0.15em] ${step.color}`}>
                      {step.label}
                    </span>
                  </div>

                  {/* CONTENT */}
                  <h3 className="mt-3 text-xl font-bold tracking-tight text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 min-h-[84px] text-sm leading-7 text-slate-400">
                    {step.description}
                  </p>

                  {/* BOTTOM */}
                  <div className="mt-auto pt-7">
                    <div className="h-px bg-white/[0.07]" />

                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-500">
                        Step {step.number}
                      </span>

                      <span className={`flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] transition-all duration-300 group-hover:border-blue-400/30 group-hover:bg-blue-500/10 ${step.color}`}>
                        <ArrowUpRight size={15} />
                      </span>
                    </div>
                  </div>

                  {/* Bottom accent */}
                  <div className={`absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r ${step.line} to-transparent transition-all duration-500 group-hover:w-full`} />
                </article>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="mx-auto mt-16 max-w-5xl sm:mt-20">

          <div className="relative overflow-hidden rounded-2xl border border-blue-400/[0.15] bg-[#101B2C] px-6 py-9 sm:px-10 sm:py-10">

            {/* Subtle CTA background accents */}
            <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-blue-500/[0.10] blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-28 left-1/3 h-52 w-52 rounded-full bg-cyan-500/[0.07] blur-[80px]" />

            <div className="relative flex flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">

              {/* CTA TEXT */}
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400">
                  <Sparkles size={14} />
                  YOUR NEXT STEP STARTS HERE
                </div>

                <h3 className="mt-3 text-xl font-bold tracking-tight text-white sm:text-2xl">
                  Ready to create your next resume?
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Turn your experience into a professional resume that helps
                  you move forward.
                </p>
              </div>

              {/* CTA BUTTON */}
              <Link
                to="/resume-builder"
                className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/30 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-500 hover:to-cyan-400 hover:shadow-xl hover:shadow-blue-950/40 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-[#101B2C]"
              >
                Start Building Your Resume
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* TRUST POINTS */}
            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 border-t border-white/[0.07] pt-6 md:justify-start">
              {[
                "Easy to get started",
                "AI-powered assistance",
                "Professional templates",
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 text-[11px] font-medium text-slate-400"
                >
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-400/10">
                    <Check size={10} className="text-emerald-400" strokeWidth={3} />
                  </span>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;