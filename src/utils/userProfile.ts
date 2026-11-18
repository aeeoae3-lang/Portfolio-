import { UserProfile, UserRole } from '../types';

const VALID_ID_REGEX = /^[a-zA-Z0-9_\-]+$/;
export const MAX_BOOKMARKED_CROPS = 100;

export function sanitizeValidIdList(ids: unknown): string[] {
  if (!Array.isArray(ids)) return [];
  const seen = new Set<string>();
  const clean: string[] = [];
  for (const item of ids) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim();
    if (!trimmed || trimmed.length > 128 || !VALID_ID_REGEX.test(trimmed)) continue;
    if (seen.has(trimmed)) continue;
    seen.add(trimmed);
    clean.push(trimmed);
    if (clean.length >= MAX_BOOKMARKED_CROPS) break;
  }
  return clean;
}

/**
 * Ensures non-owners cannot self-assign the privileged 'owner' role.
 */
export function resolveSafeUserRole(
  requestedRole: unknown,
  isVerifiedOwner: boolean
): UserRole {
  if (isVerifiedOwner) {
    return 'owner';
  }
  if (requestedRole === 'student') return 'student';
  if (requestedRole === 'researcher') return 'researcher';
  return 'farmer';
}

export function isCropBookmarked(
  bookmarkedCrops: readonly string[] | undefined | null,
  cropId: string
): boolean {
  if (!bookmarkedCrops || !cropId) return false;
  return bookmarkedCrops.includes(cropId);
}

export function toggleCropBookmark(
  bookmarkedCrops: readonly string[] | undefined | null,
  cropId: string
): string[] {
  const cleanCurrent = sanitizeValidIdList(bookmarkedCrops || []);
  const trimmedId = (cropId || '').trim();
  if (!trimmedId || trimmedId.length > 128 || !VALID_ID_REGEX.test(trimmedId)) {
    return cleanCurrent;
  }
  if (cleanCurrent.includes(trimmedId)) {
    return cleanCurrent.filter(id => id !== trimmedId);
  }
  return [trimmedId, ...cleanCurrent].slice(0, MAX_BOOKMARKED_CROPS);
}

export interface AuthUserInput {
  uid: string;
  email?: string | null;
  displayName?: string | null;
  photoURL?: string | null;
  emailVerified?: boolean;
}

/**
 * Builds a volumetric-safe UserProfile matching firebase-blueprint.json & firestore.rules.
 */
export function buildUserProfilePayload(
  authUser: AuthUserInput,
  existingProfile?: Partial<UserProfile> | null,
  isVerifiedOwner: boolean = false,
  preferredRole?: UserRole,
  nowIso: string = new Date().toISOString()
): UserProfile {
  const safeEmail = (authUser.email || existingProfile?.email || '').trim().slice(0, 200);
  const safeDisplayName = (authUser.displayName ?? existingProfile?.displayName ?? '').trim().slice(0, 100);
  const safePhotoUrl = (authUser.photoURL ?? existingProfile?.photoURL ?? '').trim().slice(0, 500);
  const role = resolveSafeUserRole(preferredRole ?? existingProfile?.role, isVerifiedOwner);
  const bookmarkedCrops = sanitizeValidIdList(existingProfile?.bookmarkedCrops ?? []);

  const profile: UserProfile = {
    userId: authUser.uid.slice(0, 128),
    email: safeEmail,
    role,
    bookmarkedCrops,
    lastLoginAt: nowIso.slice(0, 64),
    createdAt: (existingProfile?.createdAt || nowIso).slice(0, 64),
    updatedAt: nowIso.slice(0, 64)
  };

  if (safeDisplayName) {
    profile.displayName = safeDisplayName;
  }
  if (safePhotoUrl) {
    profile.photoURL = safePhotoUrl;
  }

  return profile;
}
