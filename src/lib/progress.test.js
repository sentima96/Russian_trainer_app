import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STATUS, getStats, getStatus, isValidProgress, recordAnswer } from './progress.js';

const words = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }];

test('unseen words are "new"', () => {
  assert.equal(getStatus({}, 1), STATUS.NEW);
});

test('recordAnswer marks a word known or learning and counts views', () => {
  const first = recordAnswer({}, 1, false, 1000);
  assert.deepEqual(first[1], { status: 'learning', timesSeen: 1, lastSeen: 1000 });

  const second = recordAnswer(first, 1, true, 2000);
  assert.deepEqual(second[1], { status: 'known', timesSeen: 2, lastSeen: 2000 });
});

test('recordAnswer does not mutate the previous progress object', () => {
  const before = { 1: { status: 'learning', timesSeen: 1, lastSeen: 1 } };
  const snapshot = structuredClone(before);
  const after = recordAnswer(before, 2, true, 5);

  assert.deepEqual(before, snapshot);
  assert.notEqual(after, before);
  assert.equal(getStatus(after, 1), 'learning'); // other words are carried over
});

test('getStats counts each status and rounds the percentage', () => {
  let progress = {};
  progress = recordAnswer(progress, 1, true);
  progress = recordAnswer(progress, 2, false);

  assert.deepEqual(getStats(words, progress), {
    total: 4, known: 1, learning: 1, unseen: 2, percentKnown: 25,
  });
});

test('getStats ignores progress for words that no longer exist', () => {
  const progress = recordAnswer({}, 999, true);
  const stats = getStats(words, progress);
  assert.equal(stats.known, 0);
  assert.equal(stats.unseen, 4);
});

test('getStats handles an empty word list without dividing by zero', () => {
  assert.equal(getStats([], {}).percentKnown, 0);
});

test('isValidProgress only accepts plain objects', () => {
  assert.equal(isValidProgress({}), true);
  assert.equal(isValidProgress([]), false);
  assert.equal(isValidProgress(null), false);
  assert.equal(isValidProgress('nope'), false);
  assert.equal(isValidProgress(42), false);
});
