import { useEffect, useState } from 'react';
import { loadJSON, saveJSON } from '../lib/storage.js';

/**
 * Like useState, but the value is also saved to localStorage and restored on the
 * next visit.
 *
 * - `initialValue` is used when nothing valid is saved yet.
 * - `isValid` lets the caller reject saved data of the wrong shape.
 *
 * The saved value is read once, when the component first mounts (that is what
 * passing a function to useState does). After that, React state is the source of
 * truth and the effect below simply mirrors it into storage.
 */
export function useLocalStorage(key, initialValue, isValid = () => true) {
  const [value, setValue] = useState(() => {
    const saved = loadJSON(key);
    return saved !== undefined && isValid(saved) ? saved : initialValue;
  });

  useEffect(() => {
    saveJSON(key, value);
  }, [key, value]);

  return [value, setValue];
}
