#!/usr/bin/env node
// Post-build step (after `astro build`, package.json). Edits the Vercel Build Output config written by @astrojs/vercel
// (`.vercel/output/config.json`):
//
//  1. Security headers on every response and an enforced Content-Security-Policy whose inline script and style hashes come from
//     the built HTML (src/lib/seo/security-headers.ts). The build fails when a page has an inline event handler, a `style`
//     attribute or a `javascript:` address, which that policy would block, and when a page other than 404.html (and the /nahled preview) is `noindex`
//     (the site is public).
//  2. A permanent redirect to the bare domain from www.<domain> and, once the domain is live, from the Vercel address.
//
// Our routes go BEFORE the adapter's routes. Fails loudly: a build with wrong headers must not ship.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { comingSoon, domain, domainLive, vercelAlias } from '../src/config/site.ts';
import { blockedByPolicy, contentSecurityPolicy, cspHash, inlineCode, securityHeaderRoutes } from '../src/lib/seo/security-headers.ts';

const outputDir = path.resolve('.vercel/output');
const configPath = path.join(outputDir, 'config.json');
const staticDir = path.join(outputDir, 'static');
const config = JSON.parse(await readFile(configPath, 'utf8'));
config.routes ??= [];

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(full);
    else if (entry.name.endsWith('.html')) yield full;
  }
}
const scriptHashes = new Set();
const styleHashes = new Set();
const blocked = [];
let pages = 0;
for await (const file of htmlFiles(staticDir)) {
  const html = await readFile(file, 'utf8');
  pages++;
  const { scripts, styles } = inlineCode(html);
  for (const code of scripts) scriptHashes.add(await cspHash(code));
  for (const code of styles) styleHashes.add(await cspHash(code));
  for (const problem of blockedByPolicy(html)) blocked.push(`${path.relative(staticDir, file)}: ${problem}`);
  const rel = path.relative(staticDir, file);
  const hiddenOnPurpose = rel === '404.html' || (comingSoon && rel === path.join('nahled', 'index.html'));
  if (!hiddenOnPurpose && /<meta name="robots" content="[^"]*noindex/.test(html)) {
    throw new Error(`${path.relative(staticDir, file)} is noindex, but the site is public`);
  }
}
if (pages === 0) throw new Error('No HTML in .vercel/output/static: cannot compute the Content-Security-Policy');
if (blocked.length) throw new Error(`The Content-Security-Policy would block:\n  ${[...new Set(blocked)].slice(0, 10).join('\n  ')}`);
const policy = contentSecurityPolicy({ scriptHashes: [...scriptHashes], styleHashes: [...styleHashes] });
console.log(`[vercel-headers] security headers and CSP on all routes (${pages} pages, ${scriptHashes.size} script and ${styleHashes.size} style hashes)`);

// www.<domain> → <domain>, one permanent hop with the path kept. Once the domain is live, the project's public Vercel address does
// the same, so the site has one address only.
const redirectHosts = [`www.${domain}`, ...(domainLive ? [vercelAlias] : [])];
const hostRedirects = redirectHosts.map((host) => ({
  src: '/(.*)',
  has: [{ type: 'host', value: host }],
  status: 308,
  headers: { Location: `https://${domain}/$1` },
}));
console.log(`[vercel-headers] ${redirectHosts.join(' and ')} → ${domain}`);

config.routes = [...securityHeaderRoutes(policy), ...hostRedirects, ...config.routes];
await writeFile(configPath, `${JSON.stringify(config, null, 2)}\n`);
