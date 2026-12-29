import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  BASE_SECURITY_HEADERS,
  MEASUREMENT_SOURCES,
  blockedByPolicy,
  contentSecurityPolicy,
  inlineCode,
  securityHeaderRoutes,
} from '../src/lib/seo/security-headers.ts';

test('no measurement hosts: the site has no analytics', () => {
  assert.deepEqual(MEASUREMENT_SOURCES, { script: [], connect: [], img: [] });
});

test('policy: own origin only, no unsafe-inline or eval, no style or script attributes, no frames, no forms', () => {
  const p = contentSecurityPolicy({ scriptHashes: ["'sha256-x'"], styleHashes: ["'sha256-y'"] });
  assert.equal(
    p,
    [
      "default-src 'self'",
      "script-src 'self' 'sha256-x'",
      "script-src-attr 'none'",
      "style-src 'self' 'sha256-y'",
      "style-src-attr 'none'",
      "img-src 'self'",
      "font-src 'self'",
      "connect-src 'self'",
      "frame-src 'none'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'none'",
      "object-src 'none'",
      "manifest-src 'self'",
    ].join('; '),
  );
});

test('every response gets the base headers and the policy', () => {
  assert.deepEqual(BASE_SECURITY_HEADERS, {
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'X-Frame-Options': 'DENY',
  });
  assert.deepEqual(securityHeaderRoutes('POLICY'), [
    { src: '/(.*)', headers: { ...BASE_SECURITY_HEADERS }, continue: true },
    { src: '/(.*)', headers: { 'Content-Security-Policy': 'POLICY' }, continue: true },
  ]);
});

test('inline code is found, JSON-LD is not code', () => {
  const html = '<script type="module">a()</script><script type="application/ld+json">{}</script><script src="/x.js"></script><style>b{}</style>';
  assert.deepEqual(inlineCode(html), { scripts: ['a()'], styles: ['b{}'] });
});

test('event handlers, style attributes and javascript: addresses are reported', () => {
  assert.deepEqual(blockedByPolicy('<a href="javascript:void 0" onclick="x()" style="color:red">x</a>'), [
    'javascript: address in href',
    'event handler attribute onclick',
    'style attribute',
  ]);
  assert.deepEqual(blockedByPolicy('<p>onclick=1 style=2 javascript:</p>'), []);
});
