import type { APIRoute } from 'astro';
import { siteUrl } from '../config/site.ts';
import { llmsTxt } from '../lib/seo/llms.ts';

export const GET: APIRoute = () => new Response(llmsTxt(siteUrl), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
