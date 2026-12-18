// A thin, safe wrapper around localStorage.
// localStorage can be missing or throw (private browsing, blocked cookies, full
// quota) and JSON.parse can throw on corrupted data. The app should keep working
// in all of those cases, just without saving.

function getDefaultStorage() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null; // some browsers throw just for touching localStorage
  }
}

/** Returns the saved value, or `undefined` if nothing usable is saved. */
export function loadJSON(key, storage = getDefaultStorage()) {
  if (!storage) return undefined;
  try {
    const raw = storage.getItem(key);
    return raw === null ? undefined : JSON.parse(raw);
  } catch {
    return undefined;
  }
}

/** Saves a value. Returns true on success, false if saving failed. */
export function saveJSON(key, value, storage = getDefaultStorage()) {
  if (!storage) return false;
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
