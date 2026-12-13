/** "Company, address" — address left out while it is not filled in yet. */
export const companyLine = (legal) =>
  [legal.companyName, legal.companyAddress].filter(Boolean).join(", ");

/** "Company, address, email: …" — used in the withdrawal notice and form. */
export const companyWithEmail = (legal) =>
  [companyLine(legal), legal.contactEmail && `email: ${legal.contactEmail}`].filter(Boolean).join(", ");
