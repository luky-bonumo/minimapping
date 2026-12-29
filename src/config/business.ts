// The facts of MINIMAPPING.CZ. Only true facts belong here; nothing may be invented.
// A value that we don't have yet is `null` and the page leaves it out.

/** The operator: legal name, IČ, DIČ and seat (footer and privacy page; a business website must carry them, to confirm). */
export const company: { name: string | null; ic: string | null; dic: string | null; seat: string | null } = {
  name: null,
  ic: null,
  dic: null,
  seat: null,
};

export const business = {
  name: 'MINIMAPPING.CZ',
  phone: '+420 601 663 333',
  phoneHref: 'tel:+420601663333',
  email: 'info@minimapping.cz',
  emailHref: 'mailto:info@minimapping.cz',
  area: 'Působíme po celé ČR',
} as const;

/**
 * True once `info@minimapping.cz` receives mail. Until then the address stands only where the
 * design has it (contact section, footer); our own texts and the machine-readable data give the phone number alone.
 */
export const mailboxWorks: boolean = false;

/** Addresses the design counts on: null until we have them, and then they appear on the page. */
export const links: { youtube: string | null; facebook: string | null; instagram: string | null; pacult: string | null } = {
  youtube: null,
  facebook: null,
  instagram: null,
  /** "Zjistit víc" in David Pacult's band. Until it is known, the button leads to the contact section. */
  pacult: null,
};
