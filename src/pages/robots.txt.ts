import type { APIRoute } from 'astro';
import { siteUrl } from '../config/site.ts';
import { robotsTxt } from '../lib/seo/robots.ts';

export const GET: APIRoute = () => new Response(robotsTxt(siteUrl), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
