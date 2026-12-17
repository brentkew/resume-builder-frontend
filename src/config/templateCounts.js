/*
 * Template numbers shown on the website — change them here only
 * (index.html repeats the resume total in its meta description).
 *
 * DESIGNS: resume = the templates on the Templates page (scripts/sync-templates.py prints the
 *   number: "62 templates"); coverLetter = the cover letter designs.
 * LOOKS: the big headline number, designs × counted colours, rounded DOWN to the hundred
 *   (62 × 4 = 248 → "200+"). Kept low on purpose so it sounds realistic: the editor really has
 *   14 ready-made colours plus 24 two-tone presets. Show the number of designs next to it.
 */

export const DESIGNS = {
  resume: 62,
  coverLetter: 20,
};

// Colours counted per design.
const COLOURS_COUNTED = { resume: 4, coverLetter: 7 };

/** Round down to a clean, safe number: 248 → "200+", 140 → "100+" (under 100: to the ten). */
const roundDown = (n) => {
  const step = n >= 100 ? 100 : 10;
  return `${Math.floor(n / step) * step}+`;
};

/** The headline totals: "200+" resume templates, "100+" cover letter templates. */
export const LOOKS = {
  resume: roundDown(DESIGNS.resume * COLOURS_COUNTED.resume),
  coverLetter: roundDown(DESIGNS.coverLetter * COLOURS_COUNTED.coverLetter),
};
