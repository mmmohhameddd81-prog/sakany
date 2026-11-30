import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from './AuthContext';
import { addRemoteFavorite, removeRemoteFavorite, subscribeToFavorites } from '../services/favorites';
import {
  readJSON,
  writeJSON,
  STORAGE_KEYS,
  favoritesStorageKey,
} from '../utils/localStorage';
import { isFirebaseConfigured } from '../firebase/firebase';

const FavoritesContext = createContext(null);

const normalizeIds = (value) =>
  Array.isArray(value)
    ? [...new Set(value.filter((id) => typeof id === 'string' && id.length > 0))]
    : [];

/**
 * Read the favorites for one identity.
 * - signed-in users get their own namespace: favorites/{uid}
 * - guests use favorites.guest
 * - the old shared key is migrated once, never used as live state
 */
function readFavoritesFor(uid) {
  const guest = normalizeIds(
    readJSON(STORAGE_KEYS.favoritesGuest, readJSON(STORAGE_KEYS.favorites, [])),
  );

  if (!uid) return guest;

  const key = favoritesStorageKey(uid);
  const stored = readJSON(key, null);
  const own = Array.isArray(stored) ? normalizeIds(stored) : [];
  // Merge anything saved while browsing as a guest into this account once.
  const merged = normalizeIds([...own, ...guest]);
  writeJSON(key, merged);
  writeJSON(STORAGE_KEYS.favoritesGuest, []);
  return merged;
}

export function FavoritesProvider({ children }) {
  const { user, loading: authLoading } = useAuth();
  const uid = user?.uid || null;

  const [favorites, setFavorites] = useState(() => readFavoritesFor(null));
  const favoritesRef = useRef(favorites);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [remoteAvailable, setRemoteAvailable] = useState(false);

  // In-flight writes, keyed by property ID: true = adding, false = removing.
  const pendingRef = useRef(new Map());
  // Removals that could not be written remotely; stops a snapshot re-adding them.
  const removedRef = useRef(new Set());
  const uidRef = useRef(uid);
  uidRef.current = uid;

  const commit = useCallback((next) => {
    const ids = normalizeIds(next);
    favoritesRef.current = ids;
    setFavorites(ids);
    writeJSON(favoritesStorageKey(uidRef.current), ids);
    return ids;
  }, []);

  const markSyncError = useCallback(() => {
    setRemoteAvailable(false);
    setError('favorites.syncUnavailable');
  }, []);

  useEffect(() => {
    // Wait for Firebase Auth before deciding which namespace to load.
    if (authLoading) return undefined;

    pendingRef.current.clear();
    removedRef.current.clear();
    setError('');

    // Always start from this identity's own stored list.
    commit(readFavoritesFor(uid));
    setLoading(false);

    if (!uid || !isFirebaseConfigured) {
      setRemoteAvailable(false);
      return undefined;
    }

    let active = true;
    const unsubscribe = subscribeToFavorites(
      uid,
      (remoteIds) => {
        if (!active || uidRef.current !== uid) return;

        // Local list is authoritative for the UI; remote snapshots only ADD
        // listings the user has not explicitly removed on this device.
        const merged = new Set(favoritesRef.current);
        normalizeIds(remoteIds).forEach((id) => {
          if (!removedRef.current.has(id)) merged.add(id);
        });
        pendingRef.current.forEach((isAdding, id) => {
          if (isAdding) merged.add(id);
          else merged.delete(id);
        });
        commit(merged);
      },
      () => {
        if (!active || uidRef.current !== uid) return;
        // Permission-denied or offline: keep the local list intact.
        markSyncError();
      },
    );

    return () => {
      active = false;
      unsubscribe();
    };
  }, [uid, authLoading, commit, markSyncError]);

  const toggleFavorite = useCallback(
    async (propertyId) => {
      if (!propertyId) return;

      const currentUid = uidRef.current;
      const current = favoritesRef.current;
      const isRemoving = current.includes(propertyId);
      const next = isRemoving
        ? current.filter((id) => id !== propertyId)
        : [...current, propertyId];

      // Optimistic, synchronous UI + per-identity persistence.
      commit(next);
      if (isRemoving) removedRef.current.add(propertyId);
      else removedRef.current.delete(propertyId);

      if (!currentUid || !isFirebaseConfigured) return;

      pendingRef.current.set(propertyId, !isRemoving);
      try {
        if (isRemoving) await removeRemoteFavorite(currentUid, propertyId);
        else await addRemoteFavorite(currentUid, propertyId);

        pendingRef.current.delete(propertyId);
        if (isRemoving) removedRef.current.delete(propertyId);
        setRemoteAvailable(true);
        setError('');
      } catch {
        pendingRef.current.delete(propertyId);
        // Never revert the visible list: local persistence is valid even when
        // the account sync is blocked by Firestore rules.
        markSyncError();
      }
    },
    [commit, markSyncError],
  );

  const isFavorite = useCallback((propertyId) => favorites.includes(propertyId), [favorites]);

  const value = useMemo(
    () => ({ favorites, isFavorite, toggleFavorite, loading, error, remoteAvailable }),
    [favorites, isFavorite, toggleFavorite, loading, error, remoteAvailable],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites must be used within FavoritesProvider');
  return context;
}
