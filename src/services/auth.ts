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

// Standard public / Farmer / Agriculture Student sign-in provider:
// Strictly minimal scopes ONLY (never request Google Sheets or Drive access from ordinary users).
const baseProvider = new GoogleAuthProvider();
baseProvider.setCustomParameters({ prompt: 'select_account' });

// Dedicated privileged provider used ONLY when a verified Owner explicitly authorizes Google Sheets sync.
const ownerSheetsProvider = new GoogleAuthProvider();
ownerSheetsProvider.setCustomParameters({ prompt: 'select_account' });
ownerSheetsProvider.addScope('https://www.googleapis.com/auth/spreadsheets');
ownerSheetsProvider.addScope('https://www.googleapis.com/auth/drive.file');

// In-memory token cache (never store tokens or spreadsheet IDs in localStorage)
let cachedOwnerSheetsAccessToken: string | null = null;
let isSigningIn = false;

// Clear any legacy localStorage owner bypass flags or leaked sheet IDs on boot
try {
  localStorage.removeItem('agri_owner_session');
  localStorage.removeItem('agri_owner_email');
  localStorage.removeItem('agri_google_sheet_id');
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
      if (!isOwner) {
        cachedOwnerSheetsAccessToken = null;
      }
      if (!isSigningIn && onAuthSuccess) {
        onAuthSuccess(user, isOwner ? (cachedOwnerSheetsAccessToken || '') : '', isOwner);
      }
    } else {
      cachedOwnerSheetsAccessToken = null;
      if (onAuthFailure) onAuthFailure();
    }
  });
};

export const googleSignIn = async (): Promise<{ user: User; accessToken: string; isOwner: boolean } | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, baseProvider);
    const isOwner = checkIsOwner(result.user.email, result.user.emailVerified);
    if (!isOwner) {
      cachedOwnerSheetsAccessToken = null;
    }
    return {
      user: result.user,
      accessToken: isOwner ? (cachedOwnerSheetsAccessToken || '') : '',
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

/**
 * Incrementally requests Google Sheets & Drive OAuth access ONLY when the caller is
 * already verified as an Agrovya Owner. Never called for Farmers, Students, or public visitors.
 */
export const requestOwnerSheetsAccessToken = async (): Promise<string> => {
  const currentUser = auth.currentUser;
  if (!currentUser || !checkIsOwner(currentUser.email, currentUser.emailVerified)) {
    throw new Error('Forbidden: Only verified Agrovya Owners can authorize private Google Sheets access.');
  }
  const result = await signInWithPopup(auth, ownerSheetsProvider);
  if (!checkIsOwner(result.user.email, result.user.emailVerified)) {
    cachedOwnerSheetsAccessToken = null;
    await signOut(auth).catch(() => {});
    throw new Error('Forbidden: Selected account is not an authorized Agrovya Owner.');
  }
  const credential = GoogleAuthProvider.credentialFromResult(result);
  const accessToken = credential?.accessToken || '';
  if (!accessToken) {
    throw new Error('Google Sheets OAuth authorization did not return an access token.');
  }
  cachedOwnerSheetsAccessToken = accessToken;
  return accessToken;
};

export const getFirebaseIdToken = async (forceRefresh: boolean = false): Promise<string | null> => {
  if (!auth.currentUser) return null;
  try {
    return await auth.currentUser.getIdToken(forceRefresh);
  } catch {
    return null;
  }
};

export const getAccessToken = async (): Promise<string | null> => {
  if (!auth.currentUser || !checkIsOwner(auth.currentUser.email, auth.currentUser.emailVerified)) {
    return null;
  }
  return cachedOwnerSheetsAccessToken;
};

export const setAccessToken = (token: string | null) => {
  if (!auth.currentUser || !checkIsOwner(auth.currentUser.email, auth.currentUser.emailVerified)) {
    cachedOwnerSheetsAccessToken = null;
    return;
  }
  cachedOwnerSheetsAccessToken = token;
};

export const logoutUser = async () => {
  try {
    localStorage.removeItem('agri_owner_session');
    localStorage.removeItem('agri_owner_email');
    localStorage.removeItem('agri_google_sheet_id');
  } catch {}
  await signOut(auth).catch(() => {});
  cachedOwnerSheetsAccessToken = null;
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
