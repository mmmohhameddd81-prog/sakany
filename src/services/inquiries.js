import {
  addDoc,
  collection,
  onSnapshot,
  query,
  serverTimestamp,
  where,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase/firebase';
import { readJSON, writeJSON, STORAGE_KEYS } from '../utils/localStorage';

export const GUEST_ID = 'local-guest';
const syncingFor = new Set();

const readPending = () => readJSON(STORAGE_KEYS.inquiriesPending, []);
const writePending = (items) => writeJSON(STORAGE_KEYS.inquiriesPending, items);

const timestampOf = (value) => {
  if (!value) return 0;
  if (typeof value.toMillis === 'function') return value.toMillis();
  if (typeof value.seconds === 'number') return value.seconds * 1000;
  const parsed = new Date(value).getTime();
  return Number.isFinite(parsed) ? parsed : 0;
};

const sortByNewest = (items) =>
  [...items].sort((a, b) => timestampOf(b.createdAt) - timestampOf(a.createdAt));

function buildPayload({ user, propertyId, propertyTitle, name, email, phone, message }) {
  return {
    userId: user?.uid || GUEST_ID,
    propertyId: propertyId || '',
    propertyTitle: propertyTitle || '',
    name: name || user?.displayName || '',
    email: email || user?.email || '',
    phone: phone || '',
    message: message || '',
  };
}

/**
 * Submit an inquiry.
 * - Firestore when Firebase is configured and the user is authenticated.
 * - If Firestore rejects the write (e.g. rules not published yet), the inquiry
 *   is queued per user and returned as `queued` so the UI can be honest about it.
 */
export async function submitInquiry(args) {
  const payload = buildPayload(args);

  if (isFirebaseConfigured && db) {
    if (!args.user) {
      const error = new Error('Authentication required');
      error.code = 'AUTH_REQUIRED';
      throw error;
    }

    try {
      await addDoc(collection(db, 'inquiries'), {
        ...payload,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      return { source: 'firebase' };
    } catch (error) {
      const code = error?.code || '';
      const recoverable =
        code.includes('permission-denied') ||
        code.includes('unavailable') ||
        code.includes('network') ||
        code.includes('internal');

      if (!recoverable) throw error;

      const pending = readPending();
      pending.push({
        ...payload,
        id: `pending-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        status: 'new',
        createdAt: new Date().toISOString(),
        localOnly: true,
        synced: false,
      });
      writePending(pending);
      return { source: 'queued' };
    }
  }

  const local = readJSON(STORAGE_KEYS.inquiries, []);
  local.push({
    ...payload,
    id: `local-${Date.now()}`,
    status: 'new',
    createdAt: new Date().toISOString(),
    localOnly: true,
  });
  writeJSON(STORAGE_KEYS.inquiries, local);
  return { source: 'local' };
}

/** Try to deliver queued inquiries once Firestore rules allow it. */
export async function syncPendingInquiries(uid) {
  if (!isFirebaseConfigured || !db || !uid || syncingFor.has(uid)) return { synced: 0 };
  const pending = readPending();
  const mine = pending.filter((item) => item.userId === uid && !item.synced);
  if (!mine.length) return { synced: 0 };

  syncingFor.add(uid);
  const remaining = [...pending];
  let synced = 0;

  try {
    for (const item of mine) {
      try {
        await addDoc(collection(db, 'inquiries'), {
          userId: item.userId,
          propertyId: item.propertyId || '',
          propertyTitle: item.propertyTitle || '',
          name: item.name || '',
          email: item.email || '',
          phone: item.phone || '',
          message: item.message || '',
          status: item.status || 'new',
          createdAt: serverTimestamp(),
        });
        const index = remaining.findIndex((entry) => entry.id === item.id);
        if (index >= 0) remaining.splice(index, 1);
        synced += 1;
      } catch {
        // Keep it queued and retry on the next auth/session load.
      }
    }
  } finally {
    writePending(remaining);
    syncingFor.delete(uid);
  }

  return { synced };
}

export function subscribeToInquiries(uid, onChange, onError) {
  if (isFirebaseConfigured && db && uid) {
    syncPendingInquiries(uid);

    return onSnapshot(
      query(collection(db, 'inquiries'), where('userId', '==', uid)),
      (snapshot) => {
        const remote = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        const queued = readPending()
          .filter((item) => item.userId === uid && !item.synced)
          .map((item) => ({ ...item }));
        onChange(sortByNewest([...remote, ...queued]));
      },
      (error) => {
        // Keep queued inquiries visible even when the listener is blocked.
        onChange(
          sortByNewest(
            readPending()
              .filter((item) => item.userId === uid)
              .map((item) => ({ ...item })),
          ),
        );
        if (onError) onError(error);
      },
    );
  }

  const owner = uid || GUEST_ID;
  const local = [
    ...readJSON(STORAGE_KEYS.inquiries, []),
    ...readPending(),
  ];
  onChange(sortByNewest(local.filter((item) => item.userId === owner)));
  return () => {};
}

/**
 * Contact form messages. Stored in `messages` for signed-in users, locally
 * (and clearly labelled as not sent) when Firebase/auth is unavailable.
 */
export async function submitContactMessage({ user, name, email, subject, message }) {
  const payload = {
    userId: user?.uid || GUEST_ID,
    name: name || user?.displayName || '',
    email: email || user?.email || '',
    subject: subject || '',
    message: message || '',
  };

  if (isFirebaseConfigured && db && user) {
    try {
      await addDoc(collection(db, 'messages'), {
        ...payload,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      return { source: 'firebase' };
    } catch (error) {
      console.warn('[SAKANY] Contact message queued locally:', error?.code || error);
      const local = readJSON(STORAGE_KEYS.messages, []);
      local.push({
        ...payload,
        id: `local-${Date.now()}`,
        status: 'new',
        createdAt: new Date().toISOString(),
        localOnly: true,
      });
      writeJSON(STORAGE_KEYS.messages, local);
      return { source: 'local' };
    }
  }

  const local = readJSON(STORAGE_KEYS.messages, []);
  local.push({ ...payload, id: `local-${Date.now()}`, createdAt: new Date().toISOString(), localOnly: true });
  writeJSON(STORAGE_KEYS.messages, local);
  return { source: 'local' };
}
