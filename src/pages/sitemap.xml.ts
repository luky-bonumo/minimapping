import type { APIRoute } from 'astro';
import { comingSoon, siteUrl } from '../config/site.ts';
import { sitemapXml } from '../lib/seo/sitemap.ts';

/** Every page of the site (the 404 page is left out; so is everything but the home page while the "coming soon" sign is on). */
const paths = comingSoon ? ['/'] : ['/', '/ochrana-osobnich-udaju'];

export const GET: APIRoute = () =>
  new Response(sitemapXml(paths.map((p) => `${siteUrl}${p}`)), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
