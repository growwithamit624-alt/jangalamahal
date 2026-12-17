import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, googleProvider, isFirebaseConfigured } from '../lib/firebase';
import { BOOTSTRAP_ADMIN_EMAIL } from '../types/admin';

interface AdminAuthContextValue {
  user: User | null;
  authLoading: boolean;
  checkingRole: boolean;
  isAuthorizedAdmin: boolean;
  isBootstrapOwner: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextValue | undefined>(undefined);

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [checkingRole, setCheckingRole] = useState(false);
  const [isAuthorizedAdmin, setIsAuthorizedAdmin] = useState(false);
  const [isBootstrapOwner, setIsBootstrapOwner] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const verifyAdminAccess = useCallback(async (firebaseUser: User | null) => {
    if (!firebaseUser) {
      setIsAuthorizedAdmin(false);
      setIsBootstrapOwner(false);
      setCheckingRole(false);
      return;
    }

    setCheckingRole(true);
    setAuthError(null);

    try {
      const email = (firebaseUser.email || '').toLowerCase();
      if (!firebaseUser.emailVerified) {
        setIsAuthorizedAdmin(false);
        setIsBootstrapOwner(false);
        setAuthError(
          'Your Google account email is not verified. Only verified administrator accounts can access JDA Admin.'
        );
        return;
      }

      if (email === BOOTSTRAP_ADMIN_EMAIL.toLowerCase()) {
        setIsAuthorizedAdmin(true);
        setIsBootstrapOwner(true);
        return;
      }

      const adminDoc = await getDoc(doc(db, 'admins', firebaseUser.uid));
      if (adminDoc.exists() && adminDoc.data()?.active === true) {
        setIsAuthorizedAdmin(true);
        setIsBootstrapOwner(false);
      } else {
        setIsAuthorizedAdmin(false);
        setIsBootstrapOwner(false);
        setAuthError(
          'Access denied: This Google account is not registered as an active Jangalmahal Digital Academy administrator.'
        );
      }
    } catch {
      setIsAuthorizedAdmin(false);
      setIsBootstrapOwner(false);
      setAuthError(
        'Could not verify administrator permissions. Please ensure you are signed in with an authorized account.'
      );
    } finally {
      setCheckingRole(false);
    }
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setAuthLoading(false);
      setAuthError('Firebase is not configured in this environment.');
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthLoading(false);
      void verifyAdminAccess(nextUser);
    });

    return unsubscribe;
  }, [verifyAdminAccess]);

  const signInWithGoogle = useCallback(async () => {
    if (!isFirebaseConfigured) {
      setAuthError('Firebase Authentication is unavailable.');
      return;
    }
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      const message =
        err instanceof Error ? err.message : 'Unable to complete Google sign-in.';

      if (code === 'auth/popup-closed-by-user' || message.includes('popup-closed-by-user')) {
        return;
      }

      if (code === 'auth/unauthorized-domain' || message.includes('auth/unauthorized-domain')) {
        const host = typeof window !== 'undefined' ? window.location.hostname : '';
        setAuthError(
          `This domain (${host}) is not yet listed in Firebase Authentication Authorized Domains. Add "${host}" under Firebase Console -> Authentication -> Settings -> Authorized domains, then try signing in again.`
        );
        return;
      }

      if (code === 'auth/popup-blocked' || message.includes('auth/popup-blocked')) {
        setAuthError(
          'Google Sign-In popup was blocked by your browser. Please allow popups for this site or open the app in a standalone browser tab and try again.'
        );
        return;
      }

      setAuthError(message);
    }
  }, []);

  const logout = useCallback(async () => {
    if (!isFirebaseConfigured) return;
    await signOut(auth);
    setIsAuthorizedAdmin(false);
    setIsBootstrapOwner(false);
    setAuthError(null);
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        user,
        authLoading,
        checkingRole,
        isAuthorizedAdmin,
        isBootstrapOwner,
        authError,
        signInWithGoogle,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  }
  return ctx;
}
