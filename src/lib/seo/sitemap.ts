const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** The pages of the site (home and privacy), absolute URLs. */
export function sitemapXml(urls: readonly string[]): string {
  const items = urls.map((u) => `  <url>\n    <loc>${esc(u)}</loc>\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join('\n')}\n</urlset>\n`;
}
