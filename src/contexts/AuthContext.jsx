import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../firebase/firebase';
import { createUserProfile, updateUserProfileField } from '../services/users';

const AuthContext = createContext(null);

export function friendlyAuthError(error, t) {
  const code = error?.code || '';
  if (code.includes('invalid-email') || code.includes('invalid-credential'))
    return t('auth.emailInvalid');
  if (code.includes('user-not-found')) return t('auth.userNotFound');
  if (code.includes('wrong-password')) return t('auth.wrongPassword');
  if (code.includes('email-already-in-use')) return t('auth.emailInUse');
  if (code.includes('weak-password')) return t('auth.weakPassword');
  if (code.includes('too-many-requests')) return t('auth.tooManyRequests');
  if (code.includes('network-request-failed')) return t('auth.network');
  if (code === 'FIREBASE_NOT_CONFIGURED') return t('auth.demoNoticeText');
  if (code === 'AUTH_REQUIRED') return t('details.loginToInquire');
  if (code.includes('permission-denied')) return t('inquiry.permissionDenied');
  if (code.includes('unavailable') || code.includes('network')) return t('auth.network');
  return t('auth.generic');
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(auth));
  const [warning, setWarning] = useState('');

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return undefined;
    }
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const signUp = async ({ fullName, email, password }) => {
    if (!auth) {
      const error = new Error('Firebase is not configured');
      error.code = 'FIREBASE_NOT_CONFIGURED';
      throw error;
    }
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    try {
      await updateProfile(credential.user, { displayName: fullName });
      await createUserProfile(credential.user.uid, { fullName, email });
      // Keep local state in sync immediately after displayName update.
      setUser({ ...credential.user });
      setWarning('');
    } catch (error) {
      console.error('[SAKANY] Profile setup issue:', error);
      setWarning('Your account was created, but the profile could not be saved.');
    }
    return credential.user;
  };

  const signIn = async ({ email, password }) => {
    if (!auth) {
      const error = new Error('Firebase is not configured');
      error.code = 'FIREBASE_NOT_CONFIGURED';
      throw error;
    }
    const credential = await signInWithEmailAndPassword(auth, email, password);
    setWarning('');
    return credential.user;
  };

  const logout = async () => {
    if (!auth) return;
    await signOut(auth);
    setUser(null);
  };

  const resetPassword = async (email) => {
    if (!auth) {
      const error = new Error('Firebase is not configured');
      error.code = 'FIREBASE_NOT_CONFIGURED';
      throw error;
    }
    await sendPasswordResetEmail(auth, email);
  };

  const updateDisplayName = async (fullName) => {
    if (!auth || !auth.currentUser) throw new Error('Not authenticated');
    await updateProfile(auth.currentUser, { displayName: fullName });
    try {
      await updateUserProfileField(auth.currentUser.uid, 'fullName', fullName);
    } catch (error) {
      console.warn('[SAKANY] Firestore profile update failed:', error);
    }
    setUser({ ...auth.currentUser });
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      warning,
      isAuthenticated: Boolean(user),
      isFirebaseConfigured,
      signUp,
      signIn,
      logout,
      resetPassword,
      updateDisplayName,
    }),
    [user, loading, warning],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
