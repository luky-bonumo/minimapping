import assert from 'node:assert/strict';
import { test } from 'node:test';
import { business, company, links, mailboxWorks } from '../src/config/business.ts';
import { siteUrl } from '../src/config/site.ts';
import { graph, organization, website } from '../src/lib/seo/jsonld.ts';
import { llmsTxt } from '../src/lib/seo/llms.ts';
import { robotsTxt } from '../src/lib/seo/robots.ts';
import { sitemapXml } from '../src/lib/seo/sitemap.ts';

const site = 'https://example.test';

test('robots.txt allows everything and names the sitemap (public site)', () => {
  assert.equal(robotsTxt(site), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
});

test('sitemap lists the given pages', () => {
  const xml = sitemapXml([`${site}/`, `${site}/ochrana-osobnich-udaju`]);
  assert.deepEqual([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]), [`${site}/`, `${site}/ochrana-osobnich-udaju`]);
});

test('JSON-LD: an organization with the page’s facts; a key only when its data exist; no rating, price or address', () => {
  const org = JSON.parse(graph([organization({ description: 'x' }), website()]))['@graph'][0];
  assert.equal(org['@type'], 'Organization');
  assert.equal(org.name, business.name);
  assert.equal(org.url, `${siteUrl}/`);
  assert.equal(org.telephone, business.phoneHref.replace('tel:', ''));
  assert.equal(org.areaServed.name, 'Česko');
  assert.equal('email' in org, mailboxWorks);
  assert.equal('identifier' in org, company.ic !== null);
  assert.equal('sameAs' in org, [links.youtube, links.facebook, links.instagram].some((u) => u !== null));
  for (const key of ['aggregateRating', 'priceRange', 'address', 'review']) assert.ok(!(key in org), key);
});

test('JSON-LD cannot break out of its script element', () => {
  assert.doesNotMatch(graph([{ name: '</script><script>alert(1)</script>' }]), /</);
});

test('llms.txt carries the facts of the page', () => {
  const txt = llmsTxt(site);
  assert.match(txt, /^# MINIMAPPING\.CZ/);
  for (const fact of [business.phone, 'David Pacult', '2001', 'Brandýs nad Labem', '20 000 CZK', `${site}/ochrana-osobnich-udaju`]) assert.ok(txt.includes(fact), fact);
  assert.equal(txt.includes('@'), mailboxWorks);
  assert.ok(!txt.includes(' '), 'no typesetting characters in llms.txt');
});
