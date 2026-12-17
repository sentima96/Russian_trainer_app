import { useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage.js';
import { getStats, isValidProgress, recordAnswer } from '../lib/progress.js';

// The "v1" in the key is our escape hatch: if we ever change the saved shape,
// a new key ("...:v2") starts clean instead of reading incompatible old data.
const STORAGE_KEY = 'russian-a1:progress:v1';

/**
 * Everything the UI needs to know about the learner's progress.
 * Components never touch localStorage or the progress shape directly.
 */
export function useProgress(words) {
  const [progress, setProgress] = useLocalStorage(STORAGE_KEY, {}, isValidProgress);

  const markWord = useCallback(
    (wordId, knewIt) => {
      const now = Date.now(); // read the clock out here so the updater below stays pure
      setProgress((current) => recordAnswer(current, wordId, knewIt, now));
    },
    [setProgress],
  );

  const resetProgress = useCallback(() => setProgress({}), [setProgress]);

  const stats = useMemo(() => getStats(words, progress), [words, progress]);

  return { progress, stats, markWord, resetProgress };
}
