// Czech typesetting of the page texts, applied once to the content objects (src/content):
//  - one-letter prepositions and conjunctions (a, i, k, o, s, u, v, z) never end a line (Czech typographic rule), nor do the
//    two-letter prepositions,
//  - a number keeps its unit or noun on the same line ("2 dnů", "750 let", "20 000 Kč"),
//  - a phone number and a postal code stay whole, a year stays with "roku", a number with "Praha".
// Only text is touched; keys that hold addresses, ids or SEO meta are skipped (meta stays plain for search engines).

const NBSP = '\u00a0';

export function typo(text: string): string {
  let t = text.replace(/\+\d{1,3}(?: \d{2,4})+/g, (m) => m.replace(/ /g, NBSP));
  t = t.replace(/(\d) (?=\d{3}\b)/g, `$1${NBSP}`);
  t = t.replace(/\b(\d{3}) (?=\d{2} \p{Lu})/gu, `$1${NBSP}`);
  t = t.replace(/(\d\.?) (?=[\p{L}%])/gu, `$1${NBSP}`);
  t = t.replace(/(?<=^|[\s(„–])([AaIiKkOoSsUuVvZz]) /g, `$1${NBSP}`);
  t = t.replace(/(?<=^|[\s(„–])(na|Na|do|Do|od|Od|po|Po|ve|Ve|ze|Ze|ke|Ke|za|Za) (?=[\p{L}\d])/gu, `$1${NBSP}`);
  t = t.replace(/\bnad Labem/g, `nad${NBSP}Labem`);
  t = t.replace(/\b(roku|Praha) (?=\d)/g, `$1${NBSP}`);
  return t;
}

const SKIP = new Set(['seo', 'href', 'id', 'key', 'tone', 'photo', 'num']);

/** A copy of a content object with every text field typeset. */
export function typeset<T>(value: T): T {
  if (typeof value === 'string') return typo(value) as T;
  if (Array.isArray(value)) return value.map((v) => typeset(v)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, SKIP.has(k) ? v : typeset(v)])) as T;
  }
  return value;
}

/** The same text without the typesetting characters (JSON-LD, texts compared in tests). */
export const plainText = (text: string): string => text.replaceAll(NBSP, ' ');
