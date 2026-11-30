import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase/firebase';

/** Create users/{uid} with only public profile data. Never store passwords. */
export async function createUserProfile(uid, { fullName, email }) {
  if (!isFirebaseConfigured || !db || !uid) return null;
  try {
    await setDoc(doc(db, 'users', uid), {
      fullName: fullName || '',
      email: email || '',
      createdAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    console.error('[SAKANY] Could not create user profile:', error);
    throw error;
  }
}

export async function updateUserProfileField(uid, field, value) {
  if (!isFirebaseConfigured || !db || !uid) return null;
  try {
    await setDoc(doc(db, 'users', uid), { [field]: value }, { merge: true });
    return true;
  } catch (error) {
    console.error('[SAKANY] Could not update user profile:', error);
    throw error;
  }
}

export async function getUserProfile(uid) {
  if (!isFirebaseConfigured || !db || !uid) return null;
  try {
    const snapshot = await getDoc(doc(db, 'users', uid));
    return snapshot.exists() ? snapshot.data() : null;
  } catch (error) {
    console.error('[SAKANY] Could not read user profile:', error);
    return null;
  }
}
