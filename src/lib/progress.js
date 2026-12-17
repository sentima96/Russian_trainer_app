// Pure functions for progress tracking. No React and no browser APIs in here,
// which makes them easy to test and easy to reuse.
//
// Shape of saved progress (a plain object keyed by word id):
//   { 12: { status: 'known', timesSeen: 3, lastSeen: 1763650000000 }, ... }
// A word with no entry has simply never been studied, so its status is "new".

export const STATUS = Object.freeze({
  NEW: 'new',
  LEARNING: 'learning',
  KNOWN: 'known',
});

/** Is this value safe to treat as saved progress? (Guards against corrupted storage.) */
export function isValidProgress(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Status of one word. Words without an entry are "new". */
export function getStatus(progress, wordId) {
  return progress[wordId]?.status ?? STATUS.NEW;
}

/**
 * Returns a NEW progress object with the answer recorded.
 * We never mutate the old object: React only notices state changes when it
 * receives a different object.
 */
export function recordAnswer(progress, wordId, knewIt, now = Date.now()) {
  const previous = progress[wordId];
  return {
    ...progress,
    [wordId]: {
      status: knewIt ? STATUS.KNOWN : STATUS.LEARNING,
      timesSeen: (previous?.timesSeen ?? 0) + 1,
      lastSeen: now,
    },
  };
}

/**
 * Summary numbers for the Progress screen.
 * We count by walking the CURRENT word list, so ids left over from words that
 * were later removed from the data can never inflate the numbers.
 */
export function getStats(words, progress) {
  let known = 0;
  let learning = 0;

  for (const word of words) {
    const status = getStatus(progress, word.id);
    if (status === STATUS.KNOWN) known += 1;
    else if (status === STATUS.LEARNING) learning += 1;
  }

  const total = words.length;
  return {
    total,
    known,
    learning,
    unseen: total - known - learning,
    percentKnown: total === 0 ? 0 : Math.round((known / total) * 100),
  };
}
