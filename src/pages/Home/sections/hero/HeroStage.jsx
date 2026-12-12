import { ArrowDown, Check, Search, X } from "lucide-react";

/*
 * Right side of the hero: the chosen template (a real image from the app) plus one card that
 * shows what the active feature does. Cards re-mount on change, so the "rp-card-in" animation plays.
 */

const Card = ({ title, note = "Example", children, className = "" }) => (
  <div
    className={`rp-card-in w-full rounded-2xl border border-white bg-white p-4 shadow-[0_24px_50px_-18px_rgba(14,26,43,0.45)] sm:w-[290px] ${className}`}
  >
    <div className="flex items-baseline justify-between gap-3">
      <p className="text-[12px] font-semibold uppercase tracking-wider text-ink-soft">{title}</p>
      {note && <p className="text-[11px] text-ink-soft">{note}</p>}
    </div>
    {children}
  </div>
);

const DesignCard = ({ template }) => (
  <Card title="Your design" note={null}>
    <dl className="mt-3 space-y-2.5 text-[13px]">
      <div className="flex justify-between gap-3">
        <dt className="text-ink-soft">Template</dt>
        <dd className="font-semibold text-ink">{template.name}</dd>
      </div>
      <div className="flex items-center justify-between gap-3">
        <dt className="text-ink-soft">Colour</dt>
        <dd className="flex items-center gap-2 font-semibold text-ink">
          <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: template.accent }} />
          {template.accent.toUpperCase()}
        </dd>
      </div>
      <div className="flex justify-between gap-3">
        <dt className="text-ink-soft">Fonts, spacing, layout</dt>
        <dd className="font-semibold text-ink">Yours to change</dd>
      </div>
    </dl>
    <p className="mt-3 border-t border-line pt-3 text-[12px] leading-snug text-ink-soft">
      Try another template below — the text stays the same.
    </p>
  </Card>
);

const WriteCard = ({ template }) => (
  <Card title="AI rewrite">
    <p className="mt-3 text-[13px] leading-snug text-ink-soft line-through decoration-ink-soft/40">{template.before}</p>
    <ArrowDown size={15} className="my-2 text-brand" />
    <p className="text-[13px] font-medium leading-snug text-ink">{template.after}</p>
    <div className="mt-3 flex gap-2 border-t border-line pt-3 text-[12px] font-semibold">
      <span className="rounded-md bg-ink px-2.5 py-1 text-white">Use this</span>
      <span className="rounded-md border border-line px-2.5 py-1 text-ink-soft">Try again</span>
    </div>
  </Card>
);

const CheckCard = ({ template }) => (
  <Card title="ATS check">
    <p className="mt-2 flex items-baseline gap-1.5">
      <span className="font-display text-[40px] font-semibold leading-none tracking-tight text-ink">{template.score}</span>
      <span className="text-[13px] text-ink-soft">/ 100 · {template.role}</span>
    </p>
    <div className="mt-3 h-1.5 rounded-full bg-paper-deep">
      <div className="rp-bar h-full rounded-full bg-brand" style={{ width: `${template.score}%` }} />
    </div>
    <ul className="mt-4 space-y-2 text-[13px] leading-snug text-ink">
      <li className="flex gap-2">
        <Check size={15} strokeWidth={2.5} className="mt-px shrink-0 text-brand" />
        Job title matches the ad
      </li>
      <li className="flex gap-2">
        <Check size={15} strokeWidth={2.5} className="mt-px shrink-0 text-brand" />
        {template.found} keywords found
      </li>
      <li className="flex gap-2">
        <X size={15} strokeWidth={2.5} className="mt-px shrink-0 text-[#c2410c]" />
        Add: {template.missing}
      </li>
    </ul>
  </Card>
);

const STATUS_STYLES = {
  Interview: "bg-brand-soft text-brand-dark",
  Applied: "bg-paper-deep text-ink",
  Saved: "border border-line text-ink-soft",
};

const TrackCard = ({ template }) => {
  const jobs = [
    { role: template.role, company: template.company, status: "Interview" },
    { role: template.role, company: "Acme Group", status: "Applied" },
    { role: template.role, company: "Kestrel & Co.", status: "Saved" },
  ];

  return (
    <Card title="Job tracker">
      <ul className="mt-3 divide-y divide-line">
        {jobs.map((job) => (
          <li key={job.company} className="flex items-center justify-between gap-3 py-2.5">
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-semibold text-ink">{job.company}</span>
              <span className="block truncate text-[12px] text-ink-soft">{job.role}</span>
            </span>
            <span className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] font-semibold ${STATUS_STYLES[job.status]}`}>
              {job.status}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-1 flex items-center gap-1.5 border-t border-line pt-3 text-[12px] text-ink-soft">
        <Search size={13} />
        Find jobs inside the app — coming soon
      </p>
    </Card>
  );
};

/** A cover letter drawn in the template's colour (the app renders letters live, so no image). */
const LetterSheet = ({ template }) => (
  <div
    aria-hidden="true"
    className="rp-letter-in absolute right-[5%] top-[13%] aspect-[210/297] w-[54%] overflow-hidden rounded-[3px] border border-line bg-white shadow-[0_24px_48px_-20px_rgba(14,26,43,0.35)]"
  >
    <div className="px-[8%] py-[7%]" style={{ backgroundColor: template.accent }}>
      <p className="text-[clamp(11px,1.5vw,15px)] font-semibold text-white">{template.person}</p>
      <p className="text-[clamp(8px,0.9vw,10px)] text-white/80">{template.role}</p>
    </div>
    <div className="space-y-[5%] px-[8%] py-[7%]">
      <p className="text-[clamp(8px,0.9vw,10px)] text-ink-soft">Dear Hiring Team at {template.company},</p>
      {[["100%", "94%", "97%", "62%"], ["98%", "90%", "95%", "70%"], ["96%", "55%"]].map((para, i) => (
        <div key={i} className="space-y-1.5">
          {para.map((width, j) => (
            <div key={j} className="h-[5px] rounded-full bg-paper-deep" style={{ width }} />
          ))}
        </div>
      ))}
      <p className="text-[clamp(8px,0.9vw,10px)] text-ink-soft">
        Kind regards,
        <br />
        <span className="font-semibold" style={{ color: template.accent }}>
          {template.person}
        </span>
      </p>
    </div>
  </div>
);

const CARDS = { design: DesignCard, write: WriteCard, check: CheckCard, track: TrackCard };

const HeroStage = ({ feature, template }) => {
  const FeatureCard = CARDS[feature.id];
  const showLetter = feature.id === "letter";

  return (
    <div id="hero-stage" role="tabpanel" aria-label={feature.title} className="relative">
      <div className="relative aspect-[1/1.02]">
        {/* brand panel the documents sit on */}
        <div
          aria-hidden="true"
          className="absolute bottom-[3%] left-[24%] right-0 top-[9%] overflow-hidden rounded-[28px] bg-brand"
        >
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:18px_18px]" />
          <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full border-[40px] border-white/10" />
          <div className="absolute inset-0 rounded-[28px] ring-1 ring-inset ring-white/15" />
        </div>

        <img
          key={template.id}
          src={template.image}
          alt={`${template.name} resume template with example content`}
          width={636}
          height={900}
          className={`rp-fade-in absolute top-0 aspect-[210/297] rounded-[3px] border border-line bg-white object-cover object-top shadow-[0_30px_60px_-22px_rgba(14,26,43,0.55)] transition-all duration-500 ${
            showLetter ? "left-0 w-[58%]" : "left-[4%] w-[63%]"
          }`}
        />
        {showLetter && <LetterSheet key={`letter-${template.id}`} template={template} />}

        {FeatureCard && (
          <div className="absolute bottom-[8%] right-[3%] hidden sm:block">
            <FeatureCard key={`${feature.id}-${template.id}`} template={template} />
          </div>
        )}
      </div>

      {/* On phones the card sits under the picture instead of on top of it. */}
      {FeatureCard && (
        <div className="mt-4 sm:hidden">
          <FeatureCard key={`m-${feature.id}-${template.id}`} template={template} />
        </div>
      )}
    </div>
  );
};

export default HeroStage;
