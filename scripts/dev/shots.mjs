#!/usr/bin/env node
// Full-page screenshots of pages at desktop and phone size, for design reviews. Uses the installed Google Chrome (playwright-core,
// no browser download).  node scripts/dev/shots.mjs <base-url> <out-dir> [path ...]
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright-core';

const [base = 'http://localhost:4331', out = '.cache/shots', ...paths] = process.argv.slice(2);
const list = paths.length ? paths : ['/'];
await mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const sizes = [
  { name: 'desktop', viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  { name: 'tablet', viewport: { width: 820, height: 1180 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true },
  { name: 'mobile', viewport: { width: 375, height: 812 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
];
for (const s of sizes) {
  // bypassCSP: the site's Content-Security-Policy would block the style this script injects (no smooth scrolling while capturing).
  const ctx = await browser.newContext({ ...s, bypassCSP: true });
  const page = await ctx.newPage();
  for (const p of list) {
    await page.goto(base + p, { waitUntil: 'networkidle' });
    await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
    // Lazy images: scroll to the bottom and back so every photo loads before the shot.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)); }
      window.scrollTo(0, 0);
    });
    await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 60000 }).catch(() => console.warn(`some images did not load on ${p}`));
    await page.waitForLoadState('networkidle');
    // Wait until the page height stops changing (late images), so the full-page shot is not stitched from two heights.
    let last = 0;
    for (let i = 0; i < 20; i++) {
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      if (h === last) break;
      last = h;
      await page.waitForTimeout(250);
    }
    const file = `${out}/${(p.replace(/\//g, '_') || '_').replace(/^_$/, 'home')}-${s.name}.png`;
    // Chrome cannot capture more than 16384 device pixels in one go: a long page on the 2x phone would come out stitched from
    // two passes. Such pages are captured at CSS-pixel scale instead (half resolution, but whole).
    const tall = last * (s.deviceScaleFactor ?? 1) > 16000;
    await page.screenshot({ path: file, fullPage: true, ...(tall ? { scale: 'css' } : {}) });
    console.log(file);
  }
  await ctx.close();
}
await browser.close();
