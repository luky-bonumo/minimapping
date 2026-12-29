// The texts of the page, word for word from the design. The only corrections:
// non-breaking spaces, "20 000 Kč" instead of "20.000 kč", "jediný" instead of the misspelt "jedinný" and the missing full stop.
// Times in square brackets are shown as in the design; confirm them, then remove the brackets.
import { typeset } from '../lib/typo.ts';

export const seo = {
  title: 'Videomapping na klíč pro obce – MINIMAPPING.CZ',
  description:
    'Rozzáříme radnici, kostel nebo školu příběhem vaší obce. Videomapping na klíč od návrhu po úklid, na slavnosti, výročí i rozsvícení stromu. Po celé ČR.',
} as const;

/** The "coming soon" sign on the home page (switch: `comingSoon` in src/config/site.ts). */
export const soon = typeset({
  seoTitle: 'MINIMAPPING.CZ – videomapping pro obce, web připravujeme',
  seoDescription:
    'Videomapping na klíč pro obce po celé ČR. Nový web právě připravujeme, projekci na radnici, kostel nebo školu s námi domluvíte po telefonu.',
  title: 'Už brzy svítíme',
  text: 'Web připravujeme. Projekci pro vaši obec s námi ale domluvíte už teď.',
  call: 'Zavolat',
});

export const ui = {
  skip: 'Přeskočit na obsah',
  menu: 'Menu',
  cta: 'Chci nabídku',
  homeLabel: 'MINIMAPPING.CZ, úvodní stránka',
} as const;

export const nav = [
  { id: 'sluzby', label: 'Služby' },
  { id: 'jak-to-funguje', label: 'Jak to funguje' },
  { id: 'ukazky', label: 'Ukázky' },
  { id: 'proc-my', label: 'Proč my' },
  { id: 'kontakt', label: 'Kontakt' },
] as const;

export const home = typeset({
  hero: {
    title: ['Minimapping', 'pro každou obec'],
    lead: 'Rozzáříme radnici, kostel nebo školu příběhem vaší obce. Na klíč, od návrhu po úklid.',
    imageAlt: 'Dodávka s otevřenou střechou, ze které září paprsky projektoru, na podstavci s nápisem MINIMAPPING.CZ',
  },
  about: {
    kicker: 'Kdo jsme',
    title: ['Světlo, příběh', 'vaše obec a hrdí\u00a0sousedé'],
    text: 'Jsme malé studio, které přiveze videomapping až k vám. Projekci připravíme na míru vaší budově a historii obce, přivezeme techniku, odehrajeme ji a zase uklidíme. Za projekcemi stojí David Pacult, který se videomappingu věnuje od roku 2001. Náš unikátní systém rychlé instalace je jediný svého druhu.',
    button: 'Více o nás',
  },
  services: {
    kicker: 'Služby',
    title: 'Co pro obce děláme',
    lead: 'Projekce na slavnosti, výročí i rozsvícení stromu. Vždy s obsahem na míru.',
    cards: [
      { tag: '01 · Na klíč', title: 'Videomapping na budovu', text: 'Projekce na radnici, kostel, školu nebo zámek. Přivezeme techniku, odehrajeme show a uklidíme.' },
      { tag: '02 · Venku', title: 'Projekce do prostoru', text: 'Stromy, náměstí, vodní hladina nebo pódium. Pro rozsvícení stromu, hody i festival.' },
      { tag: '03 · Obsah', title: 'Animace o vaší obci', text: 'Příběh z historie, erb, fotky a výročí obce. Náhled vám pošleme ke schválení.' },
    ],
    band: {
      tag: 'Pro firmy, festivaly a agentury',
      title: 'Služby Davida Paculta',
      text: 'AV design, motion design, projekční technologie a vedení instalací.',
      button: 'Zjistit víc',
    },
  },
  steps: {
    kicker: 'Jak to funguje',
    title: 'Čtyři kroky k projekci',
    lead: 'Vy nám řeknete termín a místo. O zbytek se postaráme my.',
    items: [
      { num: '01', title: 'Poptávka', text: 'Napíšete nebo zavoláte termín, typ akce a budovu.', note: 'Odpovíme do 2 dnů' },
      { num: '02', title: 'Návrh a cena', text: 'Prohlédneme místo, konzultujeme Vaše přání, navrhneme projekci.', note: '[4–6 týdnů před akcí]' },
      { num: '03', title: 'Příprava obsahu', text: 'Vytvoříme animaci z podkladů obce nebo historika a pošleme náhled ke schválení.', note: '[2–4 týdny]' },
      { num: '04', title: 'Den akce', text: 'Odpoledne instalace, večer projekce, po ní úklid. Vy jen pozvete sousedy.', note: '[Projekce 10 min]' },
    ],
    button: 'Začít poptávkou',
  },
  gallery: {
    kicker: 'Ukázky prací',
    title: 'Rozsvítili jsme radnice i stromy',
    lead: 'Výběr z realizací v Česku i v zahraničí.',
    items: [
      { tone: 'teal', photo: 'ostrava', tag: 'Radnice', title: 'Ostrava 750 let', text: 'Výročí města na Nové radnici v Ostravě.' },
      { tone: 'plum', photo: 'madonna', tag: 'Historická fasáda', title: 'Madonna', text: 'Permanentní projekce na štít domu, Praha.' },
      { tone: 'green', photo: 'sakura', tag: 'Veřejný prostor', title: 'Sakura', text: 'Projekce do koruny stromu, Brandýs nad Labem.' },
    ],
    button: 'Další videa na YouTube',
  },
  why: {
    kicker: 'Co pro vás uděláme',
    title: ['Proč', 'Minimapping?'],
    items: [
      { num: '01', title: 'Všechno na klíč', text: 'Projektor, zvuk, obsah, instalace i obsluha. Zajistíme propagační leták. Vy jen pozvete sousedy.' },
      {
        num: '02',
        title: 'Příběh vaší obce',
        text: 'Projekci skládáme z historie, fotek a symbolů obce. Žádná šablona, každá je jiná. Video Vám zůstává. Další rok lze promítat znova už jen za cenu příjezdu (20 000 Kč).',
      },
      { num: '03', title: 'Zkušenosti od roku 2001', text: 'Projekce na radnice, fasády a stromy v Česku, Velké Británii, Nizozemsku a Německu.' },
    ],
  },
  contact: {
    title: 'Chcete projekci?',
    /** The design's line under the heading. Until the form sends, `offlineLead` stands there. */
    lead: 'Nezávazná poptávka · odpovíme do 2 pracovních dnů',
    fields: {
      name: 'Jméno',
      town: 'Obec',
      email: 'E-mail',
      phone: 'Telefon',
      message: 'Zpráva',
      messageHint: 'Termín, typ akce, budova…',
      required: 'povinné',
    },
    button: 'Odeslat',
    /**
     * Until the mailbox is set up, nothing is sent: the line under the heading says so instead of promising a reply, and so does
     * the note shown after "Odeslat". Both end with the phone number as a link.
     */
    offlineLead: ['Formulář zatím zprávy neodesílá.', 'Zavolejte nám na'],
    offline: 'Formulář zatím zprávy neodesílá. Zavolejte nám prosím na',
  },
  footer: {
    text: 'Videomapping na klíč pro obce. Rozzáříme vaši radnici, kostel nebo školu.',
    menu: 'Menu',
    contact: 'Kontakt',
    follow: 'Sledujte nás',
    copyright: '© 2026 MINIMAPPING.CZ',
    privacy: 'Ochrana osobních údajů',
  },
});
