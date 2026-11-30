import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase/firebase';

/** Favorites live in favorites/{uid}/items/{propertyId} so rules can scope by owner. */
const itemsCollection = (uid) => collection(db, 'favorites', uid, 'items');

/**
 * Real-time listener for one user's favorites only.
 * Permission errors are passed to onError (the context keeps the local list)
 * instead of being logged as application errors.
 */
export function subscribeToFavorites(uid, onChange, onError) {
  if (!isFirebaseConfigured || !db || !uid) {
    onChange([]);
    return () => {};
  }
  return onSnapshot(
    itemsCollection(uid),
    (snapshot) => {
      onChange(snapshot.docs.map((item) => item.id).filter(Boolean));
    },
    (error) => {
      if (onError) onError(error);
    },
  );
}

export async function addRemoteFavorite(uid, propertyId) {
  if (!isFirebaseConfigured || !db || !uid || !propertyId) return false;
  await setDoc(doc(db, 'favorites', uid, 'items', propertyId), {
    propertyId,
    createdAt: serverTimestamp(),
  });
  return true;
}

export async function removeRemoteFavorite(uid, propertyId) {
  if (!isFirebaseConfigured || !db || !uid || !propertyId) return false;
  await deleteDoc(doc(db, 'favorites', uid, 'items', propertyId));
  return true;
}
