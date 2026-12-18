// Building a study deck. Pure functions again.
import { STATUS } from './progress.js';

/**
 * Fisher–Yates shuffle. Returns a new array and leaves the input untouched.
 * `random` is a parameter so tests can pass in a predictable generator.
 */
export function shuffle(items, random = Math.random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** A shuffled deck of words. With `skipKnown`, words already marked known are left out. */
export function buildDeck(words, progress, { skipKnown = false, random = Math.random } = {}) {
  const candidates = skipKnown
    ? words.filter((word) => progress[word.id]?.status !== STATUS.KNOWN)
    : words;
  return shuffle(candidates, random);
}
