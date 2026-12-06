import {
  collection,
  doc,
  getDocs,
  getDoc,
  getDocFromServer,
  setDoc,
  deleteDoc,
  onSnapshot,
  query,
  limit
} from 'firebase/firestore';
import { User } from 'firebase/auth';
import { db, auth, checkIsOwner } from './auth';
import { Crop, CropPhoto, Pest, Disease, FarmingTip, UserProfile, UserRole } from '../types';
import { normalizeCropRecord } from '../utils/cropCategories';
import { normalizeCropPhoto } from '../utils/cropGallery';
import { buildUserProfilePayload, sanitizeValidIdList } from '../utils/userProfile';
import { isFirestoreQuotaError } from '../utils/firestoreErrors';

export { isFirestoreQuotaError };

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

let quotaExhaustedForSession = false;
let hasLoggedQuotaNotice = false;

export function isFirestoreQuotaExhausted(): boolean {
  return quotaExhaustedForSession;
}

export function markFirestoreQuotaExhausted(context?: string): void {
  quotaExhaustedForSession = true;
  if (!hasLoggedQuotaNotice) {
    hasLoggedQuotaNotice = true;
    console.warn(
      `Firestore daily read quota reached${context ? ` (${context})` : ''}; falling back to local persistent storage until quota resets.`
    );
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  if (isFirestoreQuotaError(error)) {
    markFirestoreQuotaExhausted(path || operationType);
    throw new Error(
      'Quota exceeded. Free daily Firestore read quota reached — using local storage until quota resets tomorrow.'
    );
  }

  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

/**
 * Validate Connection to Firestore on boot
 */
export async function validateFirestoreConnection(): Promise<boolean> {
  if (quotaExhaustedForSession) return false;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error: any) {
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted('connection-check');
      return false;
    }
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('Firestore offline / check configuration.');
    }
    // Expected during first connection check
    return false;
  }
}

/**
 * Seed Firestore with initial agricultural database if collections are currently empty
 */
export async function seedFirestoreIfEmpty(): Promise<void> {
  try {
    if (quotaExhaustedForSession) return;
    const isVerifiedOwner = checkIsOwner(auth.currentUser?.email, auth.currentUser?.emailVerified);
    if (!isVerifiedOwner) {
      return;
    }

    const { INITIAL_CROPS, INITIAL_PESTS, INITIAL_DISEASES, INITIAL_TIPS } = await import('../data/seedData');

    const cropsSnap = await getDocs(query(collection(db, 'crops'), limit(1)));
    if (cropsSnap.empty) {
      console.log('Seeding initial crops into Firestore...');
      for (const crop of INITIAL_CROPS) {
        if (quotaExhaustedForSession) return;
        await setDoc(doc(db, 'crops', crop.id), sanitizeCropPayload(crop));
      }
    }

    const pestsSnap = await getDocs(query(collection(db, 'pests'), limit(1)));
    if (pestsSnap.empty) {
      console.log('Seeding initial pests into Firestore...');
      for (const pest of INITIAL_PESTS) {
        if (quotaExhaustedForSession) return;
        await setDoc(doc(db, 'pests', pest.id), pest);
      }
    }

    const diseasesSnap = await getDocs(query(collection(db, 'diseases'), limit(1)));
    if (diseasesSnap.empty) {
      console.log('Seeding initial diseases into Firestore...');
      for (const disease of INITIAL_DISEASES) {
        if (quotaExhaustedForSession) return;
        await setDoc(doc(db, 'diseases', disease.id), disease);
      }
    }

    const tipsSnap = await getDocs(query(collection(db, 'farmingTips'), limit(1)));
    if (tipsSnap.empty) {
      console.log('Seeding initial farming tips into Firestore...');
      for (const tip of INITIAL_TIPS) {
        if (quotaExhaustedForSession) return;
        await setDoc(doc(db, 'farmingTips', tip.id), tip);
      }
    }
  } catch (err) {
    if (isFirestoreQuotaError(err)) {
      markFirestoreQuotaExhausted('initial-seed');
      return;
    }
    console.warn('Initial seeding note (e.g. read permissions or already populated):', err);
  }
}

// REALTIME SUBSCRIPTIONS
export function subscribeToCrops(
  onData: (crops: Crop[]) => void,
  onError?: (err: Error) => void
) {
  if (quotaExhaustedForSession) return () => {};
  const path = 'crops';
  return onSnapshot(
    collection(db, path),
    (snapshot) => {
      const items: Crop[] = [];
      snapshot.forEach((docSnap) => {
        items.push(normalizeCropRecord(docSnap.data() as Crop));
      });
      if (items.length > 0) {
        onData(items);
      }
    },
    (error) => {
      if (isFirestoreQuotaError(error)) {
        markFirestoreQuotaExhausted(path);
      }
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.GET, path);
      }
    }
  );
}

/**
 * Subscribes strictly to `/crops/{cropId}/photos` subcollection for a single crop.
 */
export function subscribeToCropPhotos(
  cropId: string,
  onData: (photos: CropPhoto[]) => void,
  onError?: (err: Error) => void
) {
  if (quotaExhaustedForSession) return () => {};
  const path = `crops/${cropId}/photos`;
  return onSnapshot(
    collection(db, 'crops', cropId, 'photos'),
    (snapshot) => {
      const items: CropPhoto[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data() as Partial<CropPhoto>;
        if (data && data.imageUrl) {
          items.push(normalizeCropPhoto({ ...data, id: docSnap.id }, cropId));
        }
      });
      onData(items);
    },
    (error) => {
      if (isFirestoreQuotaError(error)) {
        markFirestoreQuotaExhausted(path);
        return;
      }
      if (onError) {
        onError(error);
      } else {
        console.warn('Firestore crop photos listener note:', error);
      }
    }
  );
}

export function subscribeToPests(
  onData: (pests: Pest[]) => void,
  onError?: (err: Error) => void
) {
  if (quotaExhaustedForSession) return () => {};
  const path = 'pests';
  return onSnapshot(
    collection(db, path),
    (snapshot) => {
      const items: Pest[] = [];
      snapshot.forEach((docSnap) => {
        items.push(docSnap.data() as Pest);
      });
      if (items.length > 0) {
        onData(items);
      }
    },
    (error) => {
      if (isFirestoreQuotaError(error)) markFirestoreQuotaExhausted(path);
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.GET, path);
      }
    }
  );
}

export function subscribeToDiseases(
  onData: (diseases: Disease[]) => void,
  onError?: (err: Error) => void
) {
  if (quotaExhaustedForSession) return () => {};
  const path = 'diseases';
  return onSnapshot(
    collection(db, path),
    (snapshot) => {
      const items: Disease[] = [];
      snapshot.forEach((docSnap) => {
        items.push(docSnap.data() as Disease);
      });
      if (items.length > 0) {
        onData(items);
      }
    },
    (error) => {
      if (isFirestoreQuotaError(error)) markFirestoreQuotaExhausted(path);
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.GET, path);
      }
    }
  );
}

export function subscribeToTips(
  onData: (tips: FarmingTip[]) => void,
  onError?: (err: Error) => void
) {
  if (quotaExhaustedForSession) return () => {};
  const path = 'farmingTips';
  return onSnapshot(
    collection(db, path),
    (snapshot) => {
      const items: FarmingTip[] = [];
      snapshot.forEach((docSnap) => {
        items.push(docSnap.data() as FarmingTip);
      });
      if (items.length > 0) {
        onData(items);
      }
    },
    (error) => {
      if (isFirestoreQuotaError(error)) markFirestoreQuotaExhausted(path);
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.GET, path);
      }
    }
  );
}

function stripUndefined<T extends Record<string, any>>(obj: T): Record<string, any> {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined));
}

function clampStr(val: string | undefined, maxLen: number): string | undefined {
  if (typeof val !== 'string') return undefined;
  const trimmed = val.trim();
  return trimmed.length > maxLen ? trimmed.slice(0, maxLen) : trimmed;
}

function sanitizeCropPayload(crop: Crop): Record<string, any> {
  const normalized = normalizeCropRecord(crop);
  return stripUndefined({
    ...normalized,
    commonName: clampStr(normalized.commonName, 150) || 'Unnamed Crop',
    scientificName: clampStr(normalized.scientificName, 150),
    family: clampStr(normalized.family, 150),
    botanical_family: clampStr(normalized.botanical_family, 100),
    cropCategory: clampStr(normalized.cropCategory, 100),
    category: clampStr(normalized.category, 100),
    subcategory: clampStr(normalized.subcategory, 100),
    colour: clampStr(normalized.colour, 200),
    shape: clampStr(normalized.shape, 300),
    size: clampStr(normalized.size, 300),
    description: clampStr(normalized.description, 3000),
    imageUrl: clampStr(normalized.imageUrl, 350000),
    seedImageUrl: clampStr(normalized.seedImageUrl, 350000),
    floweringImageUrl: clampStr(normalized.floweringImageUrl, 350000),
    matureImageUrl: clampStr(normalized.matureImageUrl, 350000),
    seedName: clampStr(normalized.seedName, 200),
    seedCaption: clampStr(normalized.seedCaption, 400),
    floweringCaption: clampStr(normalized.floweringCaption, 400),
    matureCaption: clampStr(normalized.matureCaption, 400),
    season: clampStr(normalized.season, 150),
    soilType: clampStr(normalized.soilType, 200),
    waterRequirement: clampStr(normalized.waterRequirement, 200),
    growthDuration: clampStr(normalized.growthDuration, 150),
    origin: clampStr(normalized.origin, 300),
    climate: clampStr(normalized.climate, 400),
    seedRate: clampStr(normalized.seedRate, 300),
    seedTreatment: clampStr(normalized.seedTreatment, 400),
    spacing: clampStr(normalized.spacing, 250),
    landPreparation: clampStr(normalized.landPreparation, 500),
    sowingTime: clampStr(normalized.sowingTime, 200),
    sowingMethod: clampStr(normalized.sowingMethod, 500),
    fertilizerRequirements: clampStr(normalized.fertilizerRequirements, 500),
    irrigation: clampStr(normalized.irrigation, 400),
    weedManagement: clampStr(normalized.weedManagement, 500),
    majorPests: clampStr(normalized.majorPests, 400),
    majorDiseases: clampStr(normalized.majorDiseases, 400),
    harvesting: clampStr(normalized.harvesting, 500),
    yield: clampStr(normalized.yield, 300),
    uses: clampStr(normalized.uses, 600),
    importantVarieties: clampStr(normalized.importantVarieties, 400),
    ...(auth.currentUser?.uid ? { authorId: auth.currentUser.uid } : {})
  });
}

export interface FirestoreSyncSummary {
  cropsSynced: number;
  pestsSynced: number;
  diseasesSynced: number;
  tipsSynced: number;
  stoppedByQuota: boolean;
}

/**
 * Owner-only non-destructive upsert of catalog collections into Firebase Firestore.
 */
export async function syncCatalogToFirestore(
  crops: Crop[],
  pests: Pest[],
  diseases: Disease[],
  tips: FarmingTip[]
): Promise<FirestoreSyncSummary> {
  if (!checkIsOwner(auth.currentUser?.email, auth.currentUser?.emailVerified)) {
    throw new Error('Only a verified AgroVya owner can synchronize data to Firestore.');
  }

  let cropsSynced = 0;
  let pestsSynced = 0;
  let diseasesSynced = 0;
  let tipsSynced = 0;

  for (const crop of crops) {
    if (quotaExhaustedForSession) {
      return { cropsSynced, pestsSynced, diseasesSynced, tipsSynced, stoppedByQuota: true };
    }
    const ok = await saveCropToFirestore(crop);
    if (ok) cropsSynced += 1;
  }

  for (const pest of pests) {
    if (quotaExhaustedForSession) {
      return { cropsSynced, pestsSynced, diseasesSynced, tipsSynced, stoppedByQuota: true };
    }
    const ok = await savePestToFirestore(pest);
    if (ok) pestsSynced += 1;
  }

  for (const disease of diseases) {
    if (quotaExhaustedForSession) {
      return { cropsSynced, pestsSynced, diseasesSynced, tipsSynced, stoppedByQuota: true };
    }
    const ok = await saveDiseaseToFirestore(disease);
    if (ok) diseasesSynced += 1;
  }

  for (const tip of tips) {
    if (quotaExhaustedForSession) {
      return { cropsSynced, pestsSynced, diseasesSynced, tipsSynced, stoppedByQuota: true };
    }
    const ok = await saveTipToFirestore(tip);
    if (ok) tipsSynced += 1;
  }

  return {
    cropsSynced,
    pestsSynced,
    diseasesSynced,
    tipsSynced,
    stoppedByQuota: false
  };
}

// CROP MUTATIONS
export async function saveCropToFirestore(crop: Crop): Promise<boolean> {
  if (quotaExhaustedForSession) return false;
  const path = `crops/${crop.id}`;
  try {
    const cleanPayload = sanitizeCropPayload(crop);
    await setDoc(doc(db, 'crops', crop.id), cleanPayload);
    return true;
  } catch (error) {
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted(path);
      return false;
    }
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteCropFromFirestore(cropId: string): Promise<boolean> {
  if (quotaExhaustedForSession) return false;
  const path = `crops/${cropId}`;
  try {
    await deleteDoc(doc(db, 'crops', cropId));
    return true;
  } catch (error) {
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted(path);
      return false;
    }
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// PER-CROP PHOTO GALLERY MUTATIONS (`/crops/{cropId}/photos/{photoId}`)
export async function saveCropPhotoToFirestore(crop: Crop, photo: CropPhoto): Promise<boolean> {
  if (quotaExhaustedForSession) return false;
  const path = `crops/${crop.id}/photos/${photo.id}`;
  try {
    // Ensure parent crop document exists so relational Master Gate `exists()` check succeeds
    const parentRef = doc(db, 'crops', crop.id);
    const parentSnap = await getDoc(parentRef);
    if (!parentSnap.exists()) {
      const parentSaved = await saveCropToFirestore(crop);
      if (!parentSaved && quotaExhaustedForSession) return false;
    }

    const normalized = normalizeCropPhoto(photo, crop.id);
    const cleanPayload = stripUndefined({
      ...normalized,
      ...(auth.currentUser?.uid ? { authorId: auth.currentUser.uid } : {})
    });
    await setDoc(doc(db, 'crops', crop.id, 'photos', normalized.id), cleanPayload);
    return true;
  } catch (error) {
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted(path);
      return false;
    }
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveCropPhotosBatchToFirestore(crop: Crop, photos: CropPhoto[]): Promise<boolean> {
  if (quotaExhaustedForSession) return false;
  let anySaved = false;
  for (const photo of photos) {
    if (quotaExhaustedForSession) break;
    const saved = await saveCropPhotoToFirestore(crop, photo);
    if (saved) anySaved = true;
  }
  return anySaved;
}

export async function deleteCropPhotoFromFirestore(cropId: string, photoId: string): Promise<boolean> {
  if (quotaExhaustedForSession) return false;
  const path = `crops/${cropId}/photos/${photoId}`;
  try {
    await deleteDoc(doc(db, 'crops', cropId, 'photos', photoId));
    return true;
  } catch (error) {
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted(path);
      return false;
    }
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// PEST MUTATIONS
export async function savePestToFirestore(pest: Pest): Promise<boolean> {
  if (quotaExhaustedForSession) return false;
  const path = `pests/${pest.id}`;
  try {
    const cleanPayload = stripUndefined({
      ...pest,
      ...(auth.currentUser?.uid ? { authorId: auth.currentUser.uid } : {})
    });
    await setDoc(doc(db, 'pests', pest.id), cleanPayload);
    return true;
  } catch (error) {
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted(path);
      return false;
    }
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deletePestFromFirestore(pestId: string): Promise<boolean> {
  if (quotaExhaustedForSession) return false;
  const path = `pests/${pestId}`;
  try {
    await deleteDoc(doc(db, 'pests', pestId));
    return true;
  } catch (error) {
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted(path);
      return false;
    }
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// DISEASE MUTATIONS
export async function saveDiseaseToFirestore(disease: Disease): Promise<boolean> {
  if (quotaExhaustedForSession) return false;
  const path = `diseases/${disease.id}`;
  try {
    const cleanPayload = stripUndefined({
      ...disease,
      ...(auth.currentUser?.uid ? { authorId: auth.currentUser.uid } : {})
    });
    await setDoc(doc(db, 'diseases', disease.id), cleanPayload);
    return true;
  } catch (error) {
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted(path);
      return false;
    }
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteDiseaseFromFirestore(diseaseId: string): Promise<boolean> {
  if (quotaExhaustedForSession) return false;
  const path = `diseases/${diseaseId}`;
  try {
    await deleteDoc(doc(db, 'diseases', diseaseId));
    return true;
  } catch (error) {
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted(path);
      return false;
    }
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// TIP MUTATIONS
export async function saveTipToFirestore(tip: FarmingTip): Promise<boolean> {
  if (quotaExhaustedForSession) return false;
  const path = `farmingTips/${tip.id}`;
  try {
    const cleanPayload = stripUndefined({
      ...tip,
      ...(auth.currentUser?.uid ? { authorId: auth.currentUser.uid } : {})
    });
    await setDoc(doc(db, 'farmingTips', tip.id), cleanPayload);
    return true;
  } catch (error) {
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted(path);
      return false;
    }
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteTipFromFirestore(tipId: string): Promise<boolean> {
  if (quotaExhaustedForSession) return false;
  const path = `farmingTips/${tipId}`;
  try {
    await deleteDoc(doc(db, 'farmingTips', tipId));
    return true;
  } catch (error) {
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted(path);
      return false;
    }
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

const USER_PROFILE_CACHE_PREFIX = 'agrovya_user_profile_';
const PROFILE_SYNC_COOLDOWN_MS = 15000;
const profileSyncInFlight = new Map<string, Promise<UserProfile>>();
const recentProfileSyncs = new Map<string, { syncedAt: number; profile: UserProfile }>();

export function getCachedUserProfile(uid: string): Partial<UserProfile> | null {
  try {
    const raw = localStorage.getItem(`${USER_PROFILE_CACHE_PREFIX}${uid}`);
    return raw ? (JSON.parse(raw) as Partial<UserProfile>) : null;
  } catch {
    return null;
  }
}

function writeCachedUserProfile(profile: UserProfile): void {
  recentProfileSyncs.set(profile.userId, { syncedAt: Date.now(), profile });
  try {
    localStorage.setItem(`${USER_PROFILE_CACHE_PREFIX}${profile.userId}`, JSON.stringify(profile));
  } catch {
    // ignore storage limits
  }
}

// USER PROFILE & USER DATA PERSISTENCE (`/users/{userId}`)
export function subscribeToUserProfile(
  userId: string,
  onData: (profile: UserProfile | null) => void,
  onError?: (err: Error) => void
) {
  if (quotaExhaustedForSession) return () => {};
  const path = `users/${userId}`;
  return onSnapshot(
    doc(db, 'users', userId),
    (snapshot) => {
      if (!snapshot.exists()) {
        onData(null);
        return;
      }
      const data = snapshot.data() as UserProfile;
      const normalized: UserProfile = {
        ...data,
        userId: data.userId || snapshot.id,
        bookmarkedCrops: sanitizeValidIdList(data.bookmarkedCrops)
      };
      writeCachedUserProfile(normalized);
      onData(normalized);
    },
    (error) => {
      if (isFirestoreQuotaError(error)) {
        markFirestoreQuotaExhausted(path);
      }
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.GET, path);
      }
    }
  );
}

async function waitForMatchingAuthUser(uid: string): Promise<User | null> {
  try {
    if (typeof auth.authStateReady === 'function') {
      await auth.authStateReady();
    }
  } catch {
    // ignore authStateReady issues
  }
  const current = auth.currentUser;
  if (!current || current.uid !== uid) {
    return null;
  }
  return current;
}

export function resetProfileSyncCache(uid?: string): void {
  if (uid) {
    recentProfileSyncs.delete(uid);
  } else {
    recentProfileSyncs.clear();
  }
}

export async function ensureUserProfileInFirestore(
  authUser: User,
  initialPreferredRole?: UserRole
): Promise<UserProfile> {
  const inFlight = profileSyncInFlight.get(authUser.uid);
  if (inFlight) return inFlight;

  const recent = recentProfileSyncs.get(authUser.uid);
  if (recent && Date.now() - recent.syncedAt < PROFILE_SYNC_COOLDOWN_MS) {
    return recent.profile;
  }

  const task = (async () => {
    const path = `users/${authUser.uid}`;
    const isVerifiedOwner = checkIsOwner(authUser.email, authUser.emailVerified);
    const cached = getCachedUserProfile(authUser.uid);
    const buildLocalFallback = () =>
      buildUserProfilePayload(
        {
          uid: authUser.uid,
          email: authUser.email,
          displayName: authUser.displayName,
          photoURL: authUser.photoURL,
          emailVerified: authUser.emailVerified
        },
        cached,
        isVerifiedOwner,
        cached?.role ? undefined : initialPreferredRole
      );

    if (quotaExhaustedForSession) {
      const localProfile = buildLocalFallback();
      writeCachedUserProfile(localProfile);
      return localProfile;
    }

    const activeUser = await waitForMatchingAuthUser(authUser.uid);
    if (!activeUser) {
      const localProfile = buildLocalFallback();
      writeCachedUserProfile(localProfile);
      return localProfile;
    }

    try {
      const userRef = doc(db, 'users', activeUser.uid);
      const snap = await getDoc(userRef);

      if (!auth.currentUser || auth.currentUser.uid !== activeUser.uid) {
        const localProfile = buildLocalFallback();
        writeCachedUserProfile(localProfile);
        return localProfile;
      }

      const existing = snap.exists() ? (snap.data() as Partial<UserProfile>) : cached;
      // Preserve saved Firestore role for returning accounts; only apply initialPreferredRole for brand-new accounts without a saved role
      const roleForNewAccount = existing?.role ? undefined : initialPreferredRole;
      const payload = buildUserProfilePayload(
        {
          uid: activeUser.uid,
          email: activeUser.email,
          displayName: activeUser.displayName,
          photoURL: activeUser.photoURL,
          emailVerified: activeUser.emailVerified
        },
        existing,
        checkIsOwner(activeUser.email, activeUser.emailVerified),
        roleForNewAccount
      );
      await setDoc(userRef, payload);
      writeCachedUserProfile(payload);
      return payload;
    } catch (error) {
      if (!auth.currentUser || auth.currentUser.uid !== authUser.uid) {
        const localProfile = buildLocalFallback();
        writeCachedUserProfile(localProfile);
        return localProfile;
      }
      if (isFirestoreQuotaError(error)) {
        markFirestoreQuotaExhausted(path);
        const fallbackProfile = buildLocalFallback();
        writeCachedUserProfile(fallbackProfile);
        return fallbackProfile;
      }
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  })();

  profileSyncInFlight.set(authUser.uid, task);
  try {
    return await task;
  } finally {
    profileSyncInFlight.delete(authUser.uid);
  }
}

export async function saveUserBookmarksToFirestore(
  authUser: User,
  bookmarkedCrops: string[],
  existingProfile?: Partial<UserProfile> | null
): Promise<UserProfile> {
  const path = `users/${authUser.uid}`;
  const isVerifiedOwner = checkIsOwner(authUser.email, authUser.emailVerified);
  const baseProfile = existingProfile || getCachedUserProfile(authUser.uid);
  const payload = buildUserProfilePayload(
    {
      uid: authUser.uid,
      email: authUser.email,
      displayName: authUser.displayName,
      photoURL: authUser.photoURL,
      emailVerified: authUser.emailVerified
    },
    {
      ...baseProfile,
      bookmarkedCrops: sanitizeValidIdList(bookmarkedCrops)
    },
    isVerifiedOwner
  );
  writeCachedUserProfile(payload);

  if (quotaExhaustedForSession) {
    return payload;
  }

  const activeUser = await waitForMatchingAuthUser(authUser.uid);
  if (!activeUser) {
    return payload;
  }

  try {
    const userRef = doc(db, 'users', activeUser.uid);
    let mergedPayload = payload;
    if (!baseProfile?.createdAt) {
      const snap = await getDoc(userRef);
      if (snap.exists()) {
        const remote = snap.data() as Partial<UserProfile>;
        mergedPayload = buildUserProfilePayload(
          {
            uid: activeUser.uid,
            email: activeUser.email,
            displayName: activeUser.displayName,
            photoURL: activeUser.photoURL,
            emailVerified: activeUser.emailVerified
          },
          {
            ...remote,
            bookmarkedCrops: sanitizeValidIdList(bookmarkedCrops)
          },
          checkIsOwner(activeUser.email, activeUser.emailVerified)
        );
      }
    }
    await setDoc(userRef, mergedPayload);
    writeCachedUserProfile(mergedPayload);
    return mergedPayload;
  } catch (error) {
    if (!auth.currentUser || auth.currentUser.uid !== authUser.uid) {
      return payload;
    }
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted(path);
      return payload;
    }
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function saveUserStudyRoleToFirestore(
  authUser: User,
  preferredRole: UserRole,
  existingProfile?: Partial<UserProfile> | null
): Promise<UserProfile> {
  const path = `users/${authUser.uid}`;
  const isVerifiedOwner = checkIsOwner(authUser.email, authUser.emailVerified);
  const baseProfile = existingProfile || getCachedUserProfile(authUser.uid);
  const payload = buildUserProfilePayload(
    {
      uid: authUser.uid,
      email: authUser.email,
      displayName: authUser.displayName,
      photoURL: authUser.photoURL,
      emailVerified: authUser.emailVerified
    },
    baseProfile,
    isVerifiedOwner,
    preferredRole
  );
  writeCachedUserProfile(payload);

  if (quotaExhaustedForSession) {
    return payload;
  }

  const activeUser = await waitForMatchingAuthUser(authUser.uid);
  if (!activeUser) {
    return payload;
  }

  try {
    const userRef = doc(db, 'users', activeUser.uid);
    let mergedPayload = payload;
    if (!baseProfile?.createdAt) {
      const snap = await getDoc(userRef);
      if (snap.exists()) {
        const remote = snap.data() as Partial<UserProfile>;
        mergedPayload = buildUserProfilePayload(
          {
            uid: activeUser.uid,
            email: activeUser.email,
            displayName: activeUser.displayName,
            photoURL: activeUser.photoURL,
            emailVerified: activeUser.emailVerified
          },
          remote,
          checkIsOwner(activeUser.email, activeUser.emailVerified),
          preferredRole
        );
      }
    }
    await setDoc(userRef, mergedPayload);
    writeCachedUserProfile(mergedPayload);
    return mergedPayload;
  } catch (error) {
    if (!auth.currentUser || auth.currentUser.uid !== authUser.uid) {
      return payload;
    }
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted(path);
      return payload;
    }
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
