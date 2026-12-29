import assert from 'node:assert/strict';
import { test } from 'node:test';
import { plainText, typeset, typo } from '../src/lib/typo.ts';

const N = ' ';

test('one-letter prepositions and conjunctions never end a line', () => {
  assert.equal(typo('Výběr z realizací v Česku i v zahraničí.'), `Výběr z${N}realizací v${N}Česku i${N}v${N}zahraničí.`);
  assert.equal(typo('O zbytek se postaráme my.'), `O${N}zbytek se postaráme my.`);
});

test('two-letter prepositions and "nad Labem" stay with the next word', () => {
  assert.equal(typo('Projekce na radnici'), `Projekce na${N}radnici`);
  assert.equal(typo('Odpovíme do 2 dnů'), `Odpovíme do${N}2${N}dnů`);
  assert.equal(typo('Brandýs nad Labem.'), `Brandýs nad${N}Labem.`);
});

test('numbers keep their units, phone numbers and years stay whole', () => {
  assert.equal(typo('Ostrava 750 let'), `Ostrava 750${N}let`);
  assert.equal(typo('(20 000 Kč)'), `(20${N}000${N}Kč)`);
  assert.equal(typo('+420 601 663 333'), `+420${N}601${N}663${N}333`);
  assert.equal(typo('věnuje od roku 2001'), `věnuje od${N}roku${N}2001`);
  assert.equal(typo('170 00 Praha 7'), `170${N}00${N}Praha${N}7`);
});

test('typeset leaves addresses, ids and tones alone; plainText takes the typesetting off', () => {
  assert.deepEqual(typeset({ id: 'a b', tone: 'v c', text: 'v obci' }), { id: 'a b', tone: 'v c', text: `v${N}obci` });
  assert.equal(plainText(typo('Vy nám řeknete termín a místo, od roku 2001.')), 'Vy nám řeknete termín a místo, od roku 2001.');
});
