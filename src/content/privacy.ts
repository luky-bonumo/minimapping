// The page "Ochrana osobních údajů". It describes this site as built: no cookies, no analytics, fonts and
// images from the site itself, a form that doesn't send yet, the phone as the only contact while the mailbox doesn't exist.
// The sentence about what happens to a caller's data is general; confirm it, and the company data is added when
// supplied.
import { business, company, mailboxWorks } from '../config/business.ts';
import { typeset } from '../lib/typo.ts';

export const privacySeo = {
  title: 'Ochrana osobních údajů – MINIMAPPING.CZ',
  description:
    'Jak web MINIMAPPING.CZ zachází s osobními údaji: žádné cookies, žádné měření návštěvnosti, písma a obrázky z vlastního webu. Kdo je správce a jaká máte práva.',
} as const;

const operator = [company.name ?? `provozovatel webu ${business.name}`, company.seat && `se sídlem ${company.seat}`, company.ic && `IČ ${company.ic}`]
  .filter(Boolean)
  .join(', ');
const mail = mailboxWorks ? ` nebo napsat na ${business.email}` : '';

export const privacy = typeset({
  kicker: 'GDPR',
  title: 'Ochrana osobních údajů',
  lead: 'Stručně: tento web neukládá cookies a neměří návštěvnost. Níže je podrobněji, co se s vašimi údaji děje.',
  updated: 'Platné od 2. 12. 2026',
  sections: [
    {
      title: 'Kdo je správce',
      paragraphs: [
        `Správcem osobních údajů je ${operator}. Zavolat nám můžete na ${business.phone}${mail}.`,
      ],
    },
    {
      title: 'Co se děje při návštěvě webu',
      paragraphs: [
        'Web neukládá do vašeho zařízení cookies a nepoužívá žádné nástroje na měření návštěvnosti ani reklamu. Písma a obrázky se načítají přímo z tohoto webu, ne od cizích služeb.',
        'Server, na kterém web běží, zaznamenává technické údaje o každém požadavku, například IP adresu, čas a typ prohlížeče. Slouží jen k bezpečnému a spolehlivému provozu webu, což je náš oprávněný zájem. Hosting zajišťuje společnost Vercel Inc.',
      ],
    },
    {
      title: 'Poptávkový formulář',
      paragraphs: [
        'Formulář na úvodní stránce zatím zprávy neodesílá: co do něj napíšete, zůstane jen ve vašem prohlížeči. Až ho spustíme, popíšeme zde, jak s údaji zacházíme.',
      ],
    },
    {
      title: mailboxWorks ? 'Když nám zavoláte nebo napíšete' : 'Když nám zavoláte',
      paragraphs: ['Vaše jméno, kontakt a to, co nám sdělíte, použijeme jen k odpovědi a k domluvě projekce.'],
    },
    {
      title: 'Vaše práva',
      paragraphs: [
        `Máte právo vědět, jaké údaje o vás zpracováváme, nechat je opravit nebo vymazat, omezit jejich zpracování, vznést námitku a dostat je ve strojově čitelné podobě. Stačí zavolat na ${business.phone}${mail}.`,
        'Pokud máte za to, že s vašimi údaji nezacházíme správně, můžete podat stížnost u Úřadu pro ochranu osobních údajů, Pplk. Sochora 27, 170 00 Praha 7, uoou.gov.cz.',
      ],
    },
    {
      title: 'Cookies',
      paragraphs: ['Web žádné cookies nepoužívá, proto se vás na souhlas s nimi neptáme.'],
    },
  ],
  back: 'Zpět na úvod',
});
