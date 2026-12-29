// Security headers of the whole site, written by `scripts/vercel-headers.mjs` into the Build Output config as header routes.
// Pure functions with no
// imports, tested in `tests/security-headers.test.ts`; the script only reads the built HTML and writes the config.
//
// What the site really loads:
//   scripts   Astro's bundles from `/_astro/` (small ones inlined as `<script type="module">`), the JSON-LD block (data, not
//             executed, outside CSP).
//   styles    `/_astro/*.css` and the small `<style>` blocks Astro inlines; no `style` attributes.
//   images    own origin only: the logo pictures and the icons are files of this site.
//   fonts     own origin (Unbounded, Poppins and DM Mono, self-hosted).
//   requests  none to other origins. The form doesn't send yet, no frames, no analytics.
//
// Scripts: `'self'` plus the SHA-256 hash of every inline script found in the built HTML (computed at build time, so a new
// inline script is picked up automatically and an injected one is not). No `'unsafe-inline'`, no `'unsafe-eval'`, no
// event-handler attributes (`script-src-attr 'none'`; the build fails when a page has one).

export interface BuildHeaderRoute {
  src: string;
  headers: Record<string, string>;
  continue: true;
}

/**
 * MEASUREMENT SLOT. The site has no analytics. If cookieless analytics is added later, its hosts go into these lists
 * in the same change, together with the privacy page, and `tests/security-headers.test.ts` (which asserts the lists are empty)
 * is updated on purpose.
 */
export const MEASUREMENT_SOURCES: { script: readonly string[]; connect: readonly string[]; img: readonly string[] } = {
  script: [],
  connect: [],
  img: [],
};

/** `'sha256-...'` for the exact text of an inline script or style, as browsers hash it. */
export async function cspHash(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return `'sha256-${Buffer.from(digest).toString('base64')}'`;
}

// `type` values of `<script>` blocks that are data, not code: browsers never execute them, so CSP does not apply.
const DATA_SCRIPT_TYPE = /^(?:application\/(?:ld\+)?json|text\/json)$/i;

export interface InlineCode {
  scripts: string[];
  styles: string[];
}

/** The text of every inline `<script>` (without `src`, not a data block) and every `<style>` of an HTML page. */
export function inlineCode(html: string): InlineCode {
  const scripts: string[] = [];
  const styles: string[] = [];
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    const attrs = m[1] ?? '';
    if (/\bsrc\s*=/i.test(attrs)) continue;
    const type = /\btype\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i.exec(attrs);
    if (type && DATA_SCRIPT_TYPE.test((type[1] ?? type[2] ?? type[3] ?? '').trim())) continue;
    scripts.push(m[2] ?? '');
  }
  for (const m of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi)) styles.push(m[1] ?? '');
  return { scripts, styles };
}

// A start tag with its attributes (quoted or not); the attributes are read from the second group.
const START_TAG = /<[a-z][^\s/>]*((?:\s+[^\s"'<>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*\/?>/gi;
const ATTRIBUTE = /\s([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
const URL_ATTRIBUTES = new Set(['href', 'src', 'action', 'formaction', 'xlink:href', 'data', 'poster']);

/**
 * What a page contains that the policy would silently block: an event-handler attribute (`onclick=...`), a `style` attribute or
 * a `javascript:` address. The build fails on any of them, so nothing broken ships unnoticed. Only attributes of tags count.
 */
export function blockedByPolicy(html: string): string[] {
  const markup = html.replace(/<!--[\s\S]*?-->/g, '').replace(/(<(script|style)\b[^>]*>)[\s\S]*?(<\/\2\s*>)/gi, '$1$3');
  const found: string[] = [];
  for (const tag of markup.matchAll(START_TAG)) {
    for (const attr of (tag[1] ?? '').matchAll(ATTRIBUTE)) {
      const name = (attr[1] ?? '').toLowerCase();
      const value = (attr[2] ?? attr[3] ?? attr[4] ?? '').trim();
      if (/^on[a-z]+$/.test(name)) found.push(`event handler attribute ${name}`);
      else if (name === 'style') found.push('style attribute');
      else if (URL_ATTRIBUTES.has(name) && /^javascript:/i.test(value)) found.push(`javascript: address in ${name}`);
    }
  }
  return found;
}

export interface PolicyInput {
  /** `'sha256-...'` of every inline script of the site. */
  scriptHashes: readonly string[];
  /** `'sha256-...'` of every inline `<style>` of the site. */
  styleHashes: readonly string[];
}

const unique = (values: readonly string[]): string[] => [...new Set(values)].sort();

/** The Content-Security-Policy value. Directives are separated by `; `, in a fixed order, so the header is reproducible. */
export function contentSecurityPolicy({ scriptHashes, styleHashes }: PolicyInput): string {
  const directives: Array<[string, readonly string[]]> = [
    ['default-src', ["'self'"]],
    ['script-src', ["'self'", ...unique(scriptHashes), ...MEASUREMENT_SOURCES.script]],
    ['script-src-attr', ["'none'"]],
    ['style-src', ["'self'", ...unique(styleHashes)]],
    ['style-src-attr', ["'none'"]],
    ['img-src', ["'self'", ...MEASUREMENT_SOURCES.img]],
    ['font-src', ["'self'"]],
    ['connect-src', ["'self'", ...MEASUREMENT_SOURCES.connect]],
    ['frame-src', ["'none'"]],
    ['frame-ancestors', ["'none'"]],
    ['base-uri', ["'self'"]],
    // The form is handled by src/scripts/form.ts. When it starts sending to our own endpoint, this becomes 'self'.
    ['form-action', ["'none'"]],
    ['object-src', ["'none'"]],
    ['manifest-src', ["'self'"]],
  ];
  return directives.map(([name, values]) => `${name} ${values.join(' ')}`).join('; ');
}

/** Headers that need no knowledge of the pages. */
export const BASE_SECURITY_HEADERS: Readonly<Record<string, string>> = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'X-Frame-Options': 'DENY',
};

/**
 * The two header routes, first in the config and `continue: true`, so that they apply to EVERY response of the deployment:
 * pages, images, the 404 answer.
 */
export function securityHeaderRoutes(policy: string): BuildHeaderRoute[] {
  return [
    { src: '/(.*)', headers: { ...BASE_SECURITY_HEADERS }, continue: true },
    { src: '/(.*)', headers: { 'Content-Security-Policy': policy }, continue: true },
  ];
}
