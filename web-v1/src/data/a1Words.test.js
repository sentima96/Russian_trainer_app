// Data checks: these catch typos in the word list before they reach the app.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { a1Words } from './a1Words.js';

const STRESS_MARK = '́';
const VOWELS = /[аеёиоуыэюя]/gi;
const ALLOWED_POS = [
  'noun', 'verb', 'adjective', 'adverb', 'pronoun', 'conjunction',
  'numeral', 'question word', 'phrase', 'particle', 'interjection',
];
const ALLOWED_GENDERS = ['m', 'f', 'n', 'pl'];

/** Stress rules: 2+ syllables need exactly one mark, "ё" needs none, 1 syllable needs none. */
function stressProblems(text) {
  const problems = [];
  const tokens = text.split(/[^а-яёА-ЯЁ́]+/u).filter(Boolean);

  for (const token of tokens) {
    const vowelCount = (token.match(VOWELS) ?? []).length;
    const marks = [...token].filter((char) => char === STRESS_MARK).length;
    const hasYo = /ё/i.test(token);

    if (hasYo && marks !== 0) problems.push(`"${token}" has ё and a stress mark`);
    else if (!hasYo && vowelCount >= 2 && marks !== 1) problems.push(`"${token}" needs exactly one stress mark`);
    else if (!hasYo && vowelCount < 2 && marks !== 0) problems.push(`"${token}" is one syllable, so it takes no mark`);

    if (/[^аеёиоуыэюя]́/iu.test(token)) problems.push(`"${token}" has a stress mark on a non-vowel`);
  }
  return problems;
}

test('ids are unique positive integers', () => {
  const ids = a1Words.map((word) => word.id);
  assert.equal(new Set(ids).size, ids.length, 'duplicate ids found');
  for (const id of ids) assert.ok(Number.isInteger(id) && id > 0, `bad id: ${id}`);
});

test('every word has all required fields', () => {
  for (const word of a1Words) {
    for (const field of ['ru', 'pron', 'en', 'pos']) {
      assert.ok(typeof word[field] === 'string' && word[field].trim(), `word ${word.id}: missing ${field}`);
    }
    assert.ok(word.example?.ru && word.example?.en, `word ${word.id}: missing example`);
    assert.ok(ALLOWED_POS.includes(word.pos), `word ${word.id}: unknown pos "${word.pos}"`);
  }
});

test('only nouns have a gender, and every noun has one', () => {
  for (const word of a1Words) {
    if (word.pos === 'noun') {
      assert.ok(ALLOWED_GENDERS.includes(word.gender), `noun ${word.id} (${word.en}): bad gender`);
    } else {
      assert.equal(word.gender, undefined, `word ${word.id} (${word.en}) should not have a gender`);
    }
  }
});

test('stress marks are consistent in words and example sentences', () => {
  const problems = a1Words.flatMap((word) => [
    ...stressProblems(word.ru).map((p) => `word ${word.id} ru: ${p}`),
    ...stressProblems(word.example.ru).map((p) => `word ${word.id} example: ${p}`),
  ]);
  assert.deepEqual(problems, []);
});

test('pronunciations mark exactly one stressed syllable (when there are several)', () => {
  for (const word of a1Words) {
    const parts = word.pron.split(/[\s-]+/);
    const upper = parts.filter((part) => part === part.toUpperCase() && /[A-Z]/.test(part));
    if (word.pron.includes('-')) {
      assert.equal(upper.length, 1, `word ${word.id} (${word.pron}): expected one CAPITAL syllable`);
    } else {
      assert.equal(upper.length, 0, `word ${word.id} (${word.pron}): one-syllable words stay lowercase`);
    }
  }
});

test('the list is big enough to be useful', () => {
  assert.ok(a1Words.length >= 100);
});
