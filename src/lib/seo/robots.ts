// robots.txt text. The site is public from its first deployment: every crawler is allowed, search and AI alike.
export function robotsTxt(siteUrl: string): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
}
