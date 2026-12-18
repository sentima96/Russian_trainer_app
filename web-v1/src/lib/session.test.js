import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createSession, currentWord, isFinished, sessionReducer } from './session.js';

const deck = [{ id: 1 }, { id: 2 }];

test('a new session starts on the first card, face up, with no answers', () => {
  const session = createSession(deck);
  assert.equal(session.index, 0);
  assert.equal(session.flipped, false);
  assert.equal(session.knewCount, 0);
  assert.deepEqual(currentWord(session), { id: 1 });
});

test('flip toggles the card', () => {
  const once = sessionReducer(createSession(deck), { type: 'flip' });
  assert.equal(once.flipped, true);
  assert.equal(sessionReducer(once, { type: 'flip' }).flipped, false);
});

test('answer advances, un-flips, and counts "knew it" answers', () => {
  let session = sessionReducer(createSession(deck), { type: 'flip' });
  session = sessionReducer(session, { type: 'answer', knewIt: true });
  assert.deepEqual(
    { index: session.index, flipped: session.flipped, knewCount: session.knewCount },
    { index: 1, flipped: false, knewCount: 1 },
  );

  session = sessionReducer(session, { type: 'answer', knewIt: false });
  assert.equal(session.knewCount, 1);
  assert.equal(isFinished(session), true);
  assert.equal(currentWord(session), null);
});

test('actions after the last card do nothing', () => {
  let session = createSession([{ id: 1 }]);
  session = sessionReducer(session, { type: 'answer', knewIt: true });
  assert.equal(sessionReducer(session, { type: 'answer', knewIt: true }), session);
  assert.equal(sessionReducer(session, { type: 'flip' }), session);
});

test('restart replaces the deck and resets everything', () => {
  let session = sessionReducer(createSession(deck), { type: 'answer', knewIt: true });
  session = sessionReducer(session, { type: 'restart', deck: [{ id: 9 }] });
  assert.deepEqual(session, { deck: [{ id: 9 }], index: 0, flipped: false, knewCount: 0 });
});

test('the reducer never mutates the previous state', () => {
  const before = createSession(deck);
  const snapshot = structuredClone(before);
  sessionReducer(before, { type: 'flip' });
  sessionReducer(before, { type: 'answer', knewIt: true });
  assert.deepEqual(before, snapshot);
});

test('an empty deck counts as finished straight away', () => {
  assert.equal(isFinished(createSession([])), true);
});
