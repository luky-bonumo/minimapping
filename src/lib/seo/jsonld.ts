// JSON-LD of the home page: the studio as an Organization and the website. Only facts that are on the page.
import { business, company, links, mailboxWorks } from '../../config/business.ts';
import { siteName, siteUrl } from '../../config/site.ts';

type Node = Record<string, unknown>;

export const ids = {
  organization: `${siteUrl}/#organization`,
  website: `${siteUrl}/#website`,
};

export function organization(opts: { description: string }): Node {
  const sameAs = [links.youtube, links.facebook, links.instagram].filter((u): u is string => u !== null);
  return {
    '@type': 'Organization',
    '@id': ids.organization,
    name: business.name,
    url: `${siteUrl}/`,
    logo: `${siteUrl}/og.jpg`,
    image: `${siteUrl}/og.jpg`,
    description: opts.description,
    telephone: business.phone.replace(/\s/g, ''),
    ...(mailboxWorks ? { email: business.email } : {}),
    areaServed: { '@type': 'Country', name: 'Česko' },
    ...(company.ic ? { identifier: { '@type': 'PropertyValue', propertyID: 'IČO', value: company.ic } } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function website(): Node {
  return {
    '@type': 'WebSite',
    '@id': ids.website,
    url: `${siteUrl}/`,
    name: siteName,
    inLanguage: 'cs',
    publisher: { '@id': ids.organization },
  };
}

export const graph = (nodes: Node[]): string =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
