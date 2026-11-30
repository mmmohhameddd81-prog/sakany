/** Safe localStorage helpers — never throw in private browsing or full storage. */

export function readJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null || raw === undefined) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export const STORAGE_KEYS = {
  language: 'sakany.language',
  // Legacy shared key, kept only for migrating old guest favorites.
  favorites: 'sakany.favorites',
  favoritesGuest: 'sakany.favorites.guest',
  inquiries: 'sakany.inquiries',
  inquiriesPending: 'sakany.inquiries.pending',
  messages: 'sakany.messages',
  demoNotice: 'sakany.demoNoticeDismissed',
};

/** Favorites are namespaced by user so accounts can never see each other's data. */
export function favoritesStorageKey(uid) {
  return uid ? `sakany.favorites.${uid}` : STORAGE_KEYS.favoritesGuest;
}
