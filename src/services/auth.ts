import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  initializeAuth,
  indexedDBLocalPersistence,
  browserLocalPersistence,
  browserPopupRedirectResolver,
  signInWithPopup,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile,
  onAuthStateChanged,
  type Auth,
  type User,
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

function initFirebaseAuth(firebaseApp: FirebaseApp): Auth {
  try {
    return initializeAuth(firebaseApp, {
      persistence: [indexedDBLocalPersistence, browserLocalPersistence],
      popupRedirectResolver: browserPopupRedirectResolver
    });
  } catch {
    return getAuth(firebaseApp);
  }
}

export const auth = initFirebaseAuth(app);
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

export function formatFirebaseAuthError(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: string }).code || '')
      : '';
  const message = error instanceof Error ? error.message : String(error || '');

  switch (code) {
    case 'auth/operation-not-allowed':
      return 'Email & password sign-in is not yet enabled in Firebase Authentication. Please enable the Email/Password provider in Firebase Console or continue with Google below.';
    case 'auth/email-already-in-use':
      return 'An AgroVya account with this email already exists. Please sign in instead or reset your password.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email address or password. Please check your credentials and try again.';
    case 'auth/weak-password':
      return 'Please choose a stronger password with at least 6 characters.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment before trying again.';
    case 'auth/popup-blocked':
      return 'Sign-in popup was blocked by your browser. Please allow popups for this site and try again.';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Google Sign-In was cancelled before completing.';
    case 'auth/network-request-failed':
      return 'Network error while contacting authentication service. Please check your connection and try again.';
    default:
      return message || 'Authentication could not be completed. Please try again.';
  }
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
  } catch (error: unknown) {
    console.error('Google Sign-In Error:', error);
    throw new Error(formatFirebaseAuthError(error));
  } finally {
    isSigningIn = false;
  }
};

export const emailSignUp = async (params: {
  name: string;
  email: string;
  password: string;
}): Promise<{ user: User; isOwner: boolean; verificationSent: boolean }> => {
  const cleanName = params.name.trim();
  const cleanEmail = params.email.trim();
  if (!cleanName) {
    throw new Error('Please enter your full name.');
  }
  if (!cleanEmail) {
    throw new Error('Please enter your email address.');
  }
  if (params.password.length < 6) {
    throw new Error('Please choose a password with at least 6 characters.');
  }

  try {
    isSigningIn = true;
    const credential = await createUserWithEmailAndPassword(auth, cleanEmail, params.password);
    try {
      await updateProfile(credential.user, { displayName: cleanName });
    } catch {
      // Display name update failure should not block registration
    }

    let verificationSent = false;
    try {
      await sendEmailVerification(credential.user);
      verificationSent = true;
    } catch {
      // Verification email is best-effort
    }

    const isOwner = checkIsOwner(credential.user.email, credential.user.emailVerified);
    return {
      user: credential.user,
      isOwner,
      verificationSent
    };
  } catch (error: unknown) {
    throw new Error(formatFirebaseAuthError(error));
  } finally {
    isSigningIn = false;
  }
};

export const emailSignIn = async (params: {
  email: string;
  password: string;
}): Promise<{ user: User; isOwner: boolean }> => {
  const cleanEmail = params.email.trim();
  if (!cleanEmail || !params.password) {
    throw new Error('Please enter both your email address and password.');
  }

  try {
    isSigningIn = true;
    const credential = await signInWithEmailAndPassword(auth, cleanEmail, params.password);
    const isOwner = checkIsOwner(credential.user.email, credential.user.emailVerified);
    return {
      user: credential.user,
      isOwner
    };
  } catch (error: unknown) {
    throw new Error(formatFirebaseAuthError(error));
  } finally {
    isSigningIn = false;
  }
};

export const resetUserPassword = async (email: string): Promise<void> => {
  const cleanEmail = email.trim();
  if (!cleanEmail) {
    throw new Error('Please enter your registered email address.');
  }
  try {
    await sendPasswordResetEmail(auth, cleanEmail);
  } catch (error: unknown) {
    throw new Error(formatFirebaseAuthError(error));
  }
};

export const getFirebaseIdToken = async (
  forceRefresh: boolean = false,
  userOverride?: User | null
): Promise<string | null> => {
  let targetUser = userOverride ?? auth.currentUser;
  if (!targetUser) {
    try {
      await auth.authStateReady();
    } catch {
      // ignore authStateReady errors
    }
    targetUser = auth.currentUser;
  }
  if (!targetUser) return null;
  try {
    return await targetUser.getIdToken(forceRefresh);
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
