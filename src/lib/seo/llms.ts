// llms.txt (llmstxt.org): who MINIMAPPING.CZ is and the facts of the page, for AI assistants. In English, the language models
// read best. Facts only from src/config/business.ts and the page texts (src/content/home.ts).
import { business, mailboxWorks } from '../../config/business.ts';

export function llmsTxt(siteUrl: string): string {
  return [
    '# MINIMAPPING.CZ',
    '',
    '> MINIMAPPING.CZ is a small Czech studio that brings turnkey videomapping to municipalities: a projection on the town hall, church or school that tells the story of the town. It prepares the show for the building, brings the equipment, plays it and clears up. David Pacult, who has worked in videomapping since 2001, is behind the projections. The studio works across the Czech Republic.',
    '',
    'The website is one long page in Czech and a privacy page.',
    '',
    '## Facts',
    '',
    `- Phone: ${business.phone}.${mailboxWorks ? ` E-mail: ${business.email}.` : ''}`,
    '- Services for municipalities: videomapping on a building (town hall, church, school, castle); projection into space (trees, squares, water, a stage); animation about the town from its history, coat of arms, photos and anniversary. The client approves a preview.',
    '- For companies, festivals and agencies: services of David Pacult (AV design, motion design, projection technology, installation management).',
    '- How it works: inquiry, proposal and price, content preparation, event day.',
    '- Past projections shown on the site: Ostrava 750 (New Town Hall), Madonna (permanent projection on a house gable, Prague), Sakura (projection into a tree crown, Brandýs nad Labem).',
    '- The video stays with the municipality; projecting it again the next year costs only the travel (20 000 CZK).',
    '',
    '## Pages',
    '',
    `- [Home](${siteUrl}/): services, how it works, examples and contact (Czech).`,
    `- [Privacy](${siteUrl}/ochrana-osobnich-udaju): no cookies, no analytics (Czech).`,
    '',
  ].join('\n');
}
