import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadJSON, saveJSON } from './storage.js';

// A minimal in-memory stand-in for window.localStorage.
function fakeStorage(initial = {}) {
  const data = { ...initial };
  return {
    getItem: (key) => (key in data ? data[key] : null),
    setItem: (key, value) => { data[key] = String(value); },
    raw: data,
  };
}

test('saved values round-trip', () => {
  const storage = fakeStorage();
  assert.equal(saveJSON('k', { a: [1, 2] }, storage), true);
  assert.deepEqual(loadJSON('k', storage), { a: [1, 2] });
});

test('loading a missing key gives undefined', () => {
  assert.equal(loadJSON('missing', fakeStorage()), undefined);
});

test('corrupted JSON gives undefined instead of throwing', () => {
  assert.equal(loadJSON('k', fakeStorage({ k: '{not json' })), undefined);
});

test('a storage that throws (private mode, quota) is handled quietly', () => {
  const broken = {
    getItem() { throw new Error('blocked'); },
    setItem() { throw new Error('quota'); },
  };
  assert.equal(loadJSON('k', broken), undefined);
  assert.equal(saveJSON('k', 1, broken), false);
});

test('no storage at all is handled quietly', () => {
  assert.equal(loadJSON('k', null), undefined);
  assert.equal(saveJSON('k', 1, null), false);
});
