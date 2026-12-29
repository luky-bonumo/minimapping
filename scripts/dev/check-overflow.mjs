#!/usr/bin/env node
// Layout guard: at every width from small phones to wide screens, the page must not scroll sideways and no text, button or
// photo may stick out of the viewport. Exit code 1 on any problem.
//   node scripts/dev/check-overflow.mjs [base-url] [--widths=320,1024] [--paths=/,/ochrana-osobnich-udaju]
// Uses the installed Google Chrome (playwright-core).
import { chromium } from 'playwright-core';

const args = process.argv.slice(2);
const opt = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1];
const base = args.find((a) => !a.startsWith('--')) ?? 'http://127.0.0.1:4399';
const paths = opt('paths')?.split(',') ?? ['/', '/ochrana-osobnich-udaju'];
const widths = opt('widths')?.split(',').map(Number) ?? [320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1440, 1920];

const browser = await chromium.launch({ channel: 'chrome' });
let problems = 0;
for (const w of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } });
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const found = await page.evaluate(() => {
      const out = [];
      const vw = document.documentElement.clientWidth;
      if (document.documentElement.scrollWidth > vw) out.push(`page scrolls sideways (${document.documentElement.scrollWidth}px > ${vw}px)`);
      for (const el of document.querySelectorAll('h1, h2, h3, p, a, button, summary, dt, dd, li, img, address')) {
        if (el.closest('.sr-only, dialog, [aria-hidden="true"]')) continue;
        // Content of a closed <details> (the phone menu) is not rendered.
        if (el.closest('details:not([open])') && !el.closest('summary')) continue;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) continue;
        if (r.right > vw + 0.5 || r.left < -0.5) {
          out.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} "${(el.textContent || el.getAttribute('alt') || '').trim().slice(0, 30)}" ${Math.round(r.left)}..${Math.round(r.right)}`);
        }
      }
      return out;
    });
    for (const f of found) console.log(`${w}px ${p}: ${f}`);
    problems += found.length;
  }
  await page.close();
}
await browser.close();
console.log(problems ? `${problems} problem(s)` : `no overflow at ${widths.join(', ')} px on ${paths.length} pages`);
process.exit(problems ? 1 : 0);
