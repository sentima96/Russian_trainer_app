import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildDeck, shuffle } from './deck.js';
import { recordAnswer } from './progress.js';

// A tiny predictable random generator, so shuffles are repeatable in tests.
function seededRandom(seed) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

const words = Array.from({ length: 10 }, (_, i) => ({ id: i + 1 }));

test('shuffle keeps every item and does not touch the input', () => {
  const input = [1, 2, 3, 4, 5, 6, 7, 8];
  const copy = [...input];
  const result = shuffle(input, seededRandom(42));

  assert.deepEqual(input, copy);
  assert.deepEqual([...result].sort((a, b) => a - b), copy);
});

test('shuffle is repeatable for the same random source', () => {
  const a = shuffle(words, seededRandom(7));
  const b = shuffle(words, seededRandom(7));
  assert.deepEqual(a, b);
});

test('buildDeck includes every word by default', () => {
  const deck = buildDeck(words, {}, { random: seededRandom(1) });
  assert.equal(deck.length, words.length);
});

test('buildDeck can skip known words but keeps learning and new ones', () => {
  let progress = {};
  progress = recordAnswer(progress, 1, true);   // known
  progress = recordAnswer(progress, 2, true);   // known
  progress = recordAnswer(progress, 3, false);  // learning

  const deck = buildDeck(words, progress, { skipKnown: true, random: seededRandom(1) });
  const ids = deck.map((word) => word.id);

  assert.equal(deck.length, 8);
  assert.ok(!ids.includes(1) && !ids.includes(2));
  assert.ok(ids.includes(3));
});

test('buildDeck returns an empty deck when everything is known and skipKnown is on', () => {
  let progress = {};
  for (const word of words) progress = recordAnswer(progress, word.id, true);
  assert.deepEqual(buildDeck(words, progress, { skipKnown: true }), []);
});
