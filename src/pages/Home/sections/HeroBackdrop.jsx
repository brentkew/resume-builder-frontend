/*
 * Hero background, decoration only: a soft blue wash, the brand's ring shapes, a fading grid
 * and faint resume pages behind the content. Everything stays pale so the text is easy to read.
 */

/** A pale resume page: photo, name, then two short sections. */
const GhostPage = ({ className = "" }) => (
  <div className={`absolute w-[230px] rounded-md border border-brand/15 bg-white/55 p-5 shadow-[0_30px_60px_-30px_rgba(29,99,224,0.35)] ${className}`}>
    <div className="flex items-center gap-3">
      <span className="h-10 w-10 rounded-full bg-brand/15" />
      <span className="flex-1 space-y-2">
        <span className="block h-2.5 w-4/5 rounded-full bg-brand/20" />
        <span className="block h-1.5 w-1/2 rounded-full bg-brand/10" />
      </span>
    </div>
    {[0, 1, 2].map((row) => (
      <div key={row} className="mt-6 space-y-2">
        <span className="block h-2 w-1/3 rounded-full bg-brand/20" />
        <span className="block h-1.5 rounded-full bg-brand/10" />
        <span className="block h-1.5 rounded-full bg-brand/10" />
        <span className="block h-1.5 w-3/4 rounded-full bg-brand/10" />
      </div>
    ))}
  </div>
);

const HeroBackdrop = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    {/* colour wash: white behind the headline, blue towards the right and the bottom */}
    <div className="absolute inset-0 bg-[linear-gradient(115deg,#ffffff_0%,#f3f7ff_38%,#dbe8ff_72%,#c9dcff_100%)]" />
    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#dce8ff] to-transparent" />

    {/* grid on the right, fading out */}
    <div className="absolute inset-y-0 right-0 hidden w-3/5 bg-[linear-gradient(to_right,rgba(29,99,224,0.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(29,99,224,0.09)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_left,black,transparent)] lg:block" />

    {/* brand rings */}
    <div className="absolute -right-40 -top-52 h-[560px] w-[560px] rounded-full border-[76px] border-white/55" />
    <div className="absolute -bottom-72 -left-48 h-[560px] w-[560px] rounded-full border-[76px] border-brand/[0.07]" />

    {/* faint pages: only where there is free space */}
    <GhostPage className="left-[43%] top-[-120px] hidden rotate-[14deg] xl:block" />
    <GhostPage className="-left-[110px] top-[46%] hidden rotate-[-13deg] min-[1600px]:block" />
    <GhostPage className="-right-[96px] bottom-[-40px] hidden rotate-[10deg] lg:block" />
  </div>
);

export default HeroBackdrop;
