// Site-wide constants.

/** The main domain. The bare domain is the main address; www redirects to it (scripts/vercel-headers.mjs). */
export const domain = 'minimapping.cz';

/** The project's public Vercel address. */
export const vercelAlias = 'minimapping-web.vercel.app';

/**
 * The switch of the launch: true once the DNS of the domain points to Vercel. Then the domain becomes the
 * canonical address and the Vercel address redirects to it. Until then the Vercel address is the site's only one.
 */
export const domainLive = false;

/**
 * The "coming soon" sign. true: the home page shows only the logo, a short text and the phone; the full website is at /nahled.
 * false: the full website is the home page and /nahled is gone.
 */
export const comingSoon: boolean = true;

/** Canonical origin, used for canonical, Open Graph, sitemap and JSON-LD. */
export const siteUrl: string = `https://${domainLive ? domain : vercelAlias}`;
export const siteName = 'MINIMAPPING.CZ';
