import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  User,
  signOut
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

export const PRIMARY_OWNER_EMAIL = 'kalkotwaratharva77@gmail.com';
export const BUSINESS_CONTACT_EMAIL = 'agrovya.contact@gmail.com';
export const OWNER_EMAILS: readonly string[] = [
  PRIMARY_OWNER_EMAIL,
  BUSINESS_CONTACT_EMAIL
];

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);
export const db = getFirestore(app, (firebaseConfig as any).firestoreDatabaseId); /* CRITICAL: The app will break without this line */

// Standard public / Farmer / Agriculture Student / Owner Firebase Google sign-in provider
const baseProvider = new GoogleAuthProvider();
baseProvider.setCustomParameters({ prompt: 'select_account' });

let isSigningIn = false;

// Clear any legacy localStorage flags on boot
try {
  localStorage.removeItem('agri_owner_session');
  localStorage.removeItem('agri_owner_email');
} catch {
  // Ignore storage issues
}

export const initAuth = (
  onAuthSuccess?: (user: User, token: string, isOwner: boolean) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      const isOwner = checkIsOwner(user.email, user.emailVerified);
      if (!isSigningIn && onAuthSuccess) {
        onAuthSuccess(user, '', isOwner);
      }
    } else {
      if (onAuthFailure) onAuthFailure();
    }
  });
};

export const googleSignIn = async (): Promise<{ user: User; accessToken: string; isOwner: boolean } | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, baseProvider);
    const isOwner = checkIsOwner(result.user.email, result.user.emailVerified);
    return {
      user: result.user,
      accessToken: '',
      isOwner
    };
  } catch (error: any) {
    console.error('Google Sign-In Error:', error);
    if (error.code === 'auth/popup-blocked') {
      throw new Error('Sign-in popup was blocked by your browser. Please allow popups for this site and try again.');
    }
    if (error.code === 'auth/popup-closed-by-user' || error.code === 'auth/cancelled-popup-request') {
      throw new Error('Google Sign-In was cancelled before completing.');
    }
    throw error;
  } finally {
    isSigningIn = false;
  }
};

export const getFirebaseIdToken = async (forceRefresh: boolean = false): Promise<string | null> => {
  if (!auth.currentUser) return null;
  try {
    return await auth.currentUser.getIdToken(forceRefresh);
  } catch {
    return null;
  }
};

export const logoutUser = async () => {
  try {
    localStorage.removeItem('agri_owner_session');
    localStorage.removeItem('agri_owner_email');
  } catch {}
  await signOut(auth).catch(() => {});
};

export const checkIsOwner = (
  email: string | null | undefined,
  emailVerified: boolean = true
): boolean => {
  if (!email || !emailVerified) return false;
  const cleanEmail = email.trim().toLowerCase();
  if (OWNER_EMAILS.some(ownerEmail => ownerEmail.toLowerCase() === cleanEmail)) {
    return true;
  }
  return false;
};
