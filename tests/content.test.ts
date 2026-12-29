// Checks that the facts have the right form, the menu leads to real sections and the search snippets fit. Texts can be changed freely.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { business, company, links } from '../src/config/business.ts';
import { domain, domainLive, siteUrl, vercelAlias } from '../src/config/site.ts';
import { home, nav, seo } from '../src/content/home.ts';
import { privacy, privacySeo } from '../src/content/privacy.ts';

test('phone and e-mail links match what is shown; the menu leads to the page’s sections', () => {
  assert.equal(business.phoneHref, `tel:${business.phone.replaceAll(' ', '')}`);
  assert.equal(business.emailHref, `mailto:${business.email}`);
  assert.deepEqual(nav.map((n) => n.id), ['sluzby', 'jak-to-funguje', 'ukazky', 'proc-my', 'kontakt']);
});

test('nothing invented: a fact the client hasn’t supplied is null, a supplied one has the right form', () => {
  const ok = (v: string | null, form: RegExp) => v === null || form.test(v);
  assert.ok(ok(company.name, /\S/), 'name');
  assert.ok(ok(company.ic, /^\d{8}$/), 'IČ');
  assert.ok(ok(company.dic, /^CZ\d{8,10}$/), 'DIČ');
  assert.ok(ok(company.seat, /\d{3} ?\d{2} /), 'seat with a postal code');
  for (const [name, url] of Object.entries(links)) assert.ok(ok(url, /^https:\/\/\S+$/), name);
  assert.doesNotMatch(JSON.stringify({ home, privacy }), /\[doplnit\]|\[dodáme\]|lorem|TODO/i);
});

test('one address: the domain once it is live, the Vercel address until then', () => {
  assert.equal(domain, 'minimapping.cz');
  assert.equal(vercelAlias, 'minimapping-web.vercel.app');
  assert.equal(siteUrl, `https://${domainLive ? domain : vercelAlias}`);
});

test('titles and descriptions fit the search snippet', () => {
  for (const s of [seo, privacySeo]) {
    assert.ok(s.title.length <= 60, `title ${s.title.length} chars`);
    assert.ok(s.description.length >= 120 && s.description.length <= 160, `description ${s.description.length} chars`);
  }
  assert.match(seo.title, /Videomapping/i);
  assert.match(seo.description, /Videomapping/i);
});
