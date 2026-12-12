/*
 * Template numbers shown on the website — change them here only.
 *
 * DESIGNS = the base designs in the app (keep exact).
 *   resume:      resume-builder-admin/src/config/resumeTemplatesConfig.js
 *   coverLetter: resume-builder-admin/src/coverLetters/coverLetterTemplates.js
 *
 * PRESETS = how many ready-made colour versions of each design are counted as templates.
 *   7 for every design (the low end of the 7–8 plan). Two-column designs also have 24 two-tone
 *   presets in the editor, but those are counted as a colour option, not as extra templates.
 *
 * The totals below are calculated from these and rounded DOWN to the hundred (245 → "200+",
 * 140 → "100+"), so the website
 * never claims more templates than exist. Make sure the colour templates are live on the
 * Templates page before launch (see resume-builder-api/docs/TODO_TASK.md, item 2).
 * Set USE_TEMPLATE_TOTALS to false to go back to "35 designs, any colour".
 */

export const USE_TEMPLATE_TOTALS = true;

export const DESIGNS = {
  resumeOneColumn: 15,
  resumeTwoColumn: 20,
  coverLetter: 20,
};
DESIGNS.resume = DESIGNS.resumeOneColumn + DESIGNS.resumeTwoColumn; // 35

export const PRESETS = {
  resumeOneColumn: 7,
  resumeTwoColumn: 7,
  coverLetter: 7,
};

/** Exact number of templates (base designs × colour presets). */
export const TEMPLATE_TOTALS = {
  resume: DESIGNS.resumeOneColumn * PRESETS.resumeOneColumn + DESIGNS.resumeTwoColumn * PRESETS.resumeTwoColumn, // 245
  coverLetter: DESIGNS.coverLetter * PRESETS.coverLetter, // 140
};

/** Round down to a clean, safe number: 245 → "200+", 140 → "100+" (under 100: to the ten). */
const roundDown = (n) => {
  const step = n >= 100 ? 100 : 10;
  return `${Math.floor(n / step) * step}+`;
};

/** What headlines show, or null to fall back to "<designs> designs, any colour". */
export const LOOKS = USE_TEMPLATE_TOTALS
  ? { resume: roundDown(TEMPLATE_TOTALS.resume), coverLetter: roundDown(TEMPLATE_TOTALS.coverLetter) }
  : { resume: null, coverLetter: null };
