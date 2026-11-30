import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  browserLocalPersistence,
  getAuth,
  setPersistence,
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

/**
 * Centralized Firebase configuration.
 * Values are read ONLY from environment variables — never hardcoded here.
 * See .env.example / README.md for the exact list of variables required.
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const requiredKeys = [
  'apiKey',
  'authDomain',
  'projectId',
  'storageBucket',
  'messagingSenderId',
  'appId',
];

export const missingFirebaseKeys = requiredKeys.filter(
  (key) => !firebaseConfig[key] || String(firebaseConfig[key]).trim() === '',
);

/**
 * True only when every required value exists. The rest of the application
 * checks this flag and falls back to clearly-labelled local demo behaviour
 * instead of crashing or pretending to be connected.
 */
export const isFirebaseConfigured = missingFirebaseKeys.length === 0;

let app = null;
let auth = null;
let db = null;
let initError = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length ? getApp() : initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    // Persistent sessions: users stay signed in after a browser restart.
    setPersistence(auth, browserLocalPersistence).catch((error) => {
      console.warn('[SAKANY] Could not set auth persistence:', error?.message);
    });
  } catch (error) {
    initError = error;
    auth = null;
    db = null;
    console.error('[SAKANY] Firebase initialization failed:', error);
  }
}

export { app, auth, db, initError };

/** Human-readable reason why Firebase is unavailable, for UI messages. */
export const firebaseUnavailableReason = isFirebaseConfigured
  ? initError
    ? `Firebase could not start: ${initError.message}`
    : ''
  : `Missing environment variable(s): ${missingFirebaseKeys
      .map((key) => `VITE_FIREBASE_${key.replace(/[A-Z]/g, (m) => `_${m}`).toUpperCase()}`)
      .join(', ')}`;
