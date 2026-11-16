import type { Crop, CropPhoto, Disease, FarmingTip, Pest, UserRole } from '../types/index.ts';
import { normalizeCropRecord } from '../utils/cropCategories.ts';
import { normalizeCropPhoto } from '../utils/cropGallery.ts';
import { isOwnerEmail } from '../utils/filterAndSearch.ts';
import type { DecodedFirebaseToken } from './firebaseTokenVerifier.ts';

export const AUTHORIZED_OWNER_EMAILS: readonly string[] = [
  'kalkotwaratharva77@gmail.com',
  'agrovya.contact@gmail.com'
];

export type ServerAction =
  | 'read_catalog'
  | 'search_catalog'
  | 'manage_own_profile'
  | 'write_crops'
  | 'manage_crop_gallery'
  | 'write_pests'
  | 'write_diseases'
  | 'write_tips'
  | 'access_google_sheets';

export interface VerifiedPrincipal {
  authenticated: boolean;
  uid: string | null;
  email: string | null;
  emailVerified: boolean;
  role: UserRole | 'guest';
  isOwner: boolean;
  permissions: {
    canReadCatalog: boolean;
    canSearchCatalog: boolean;
    canAccessFarmingResources: boolean;
    canAccessEducationalResources: boolean;
    canManageOwnProfile: boolean;
    canWriteDatabase: boolean;
    canAccessGoogleSheets: boolean;
  };
}

const VALID_ID_REGEX = /^[a-zA-Z0-9_\-]+$/;
const SPREADSHEET_ID_REGEX = /^[a-zA-Z0-9_\-]{10,128}$/;

export function isValidEntityId(id: unknown): id is string {
  return typeof id === 'string' && id.length > 0 && id.length <= 128 && VALID_ID_REGEX.test(id);
}

/**
 * Resolves a verified server-side role from a cryptographically verified Firebase token.
 * Unverified emails or client-claimed owner flags are NEVER trusted.
 */
export function resolveServerPrincipal(
  token: DecodedFirebaseToken | null,
  savedNonOwnerRole?: UserRole | null
): VerifiedPrincipal {
  if (!token) {
    return {
      authenticated: false,
      uid: null,
      email: null,
      emailVerified: false,
      role: 'guest',
      isOwner: false,
      permissions: {
        canReadCatalog: true,
        canSearchCatalog: true,
        canAccessFarmingResources: true,
        canAccessEducationalResources: true,
        canManageOwnProfile: false,
        canWriteDatabase: false,
        canAccessGoogleSheets: false
      }
    };
  }

  const verifiedOwner =
    token.emailVerified === true &&
    isOwnerEmail(token.email, AUTHORIZED_OWNER_EMAILS);

  if (verifiedOwner) {
    return {
      authenticated: true,
      uid: token.uid,
      email: token.email,
      emailVerified: true,
      role: 'owner',
      isOwner: true,
      permissions: {
        canReadCatalog: true,
        canSearchCatalog: true,
        canAccessFarmingResources: true,
        canAccessEducationalResources: true,
        canManageOwnProfile: true,
        canWriteDatabase: true,
        canAccessGoogleSheets: true
      }
    };
  }

  // Ordinary authenticated user: STRICTLY 'farmer' or 'student' (never 'owner')
  const safeRole: UserRole = savedNonOwnerRole === 'student' ? 'student' : 'farmer';
  return {
    authenticated: true,
    uid: token.uid,
    email: token.email,
    emailVerified: token.emailVerified,
    role: safeRole,
    isOwner: false,
    permissions: {
      canReadCatalog: true,
      canSearchCatalog: true,
      canAccessFarmingResources: true,
      canAccessEducationalResources: true,
      canManageOwnProfile: token.emailVerified === true,
      canWriteDatabase: false,
      canAccessGoogleSheets: false
    }
  };
}

export function authorizeAction(
  principal: VerifiedPrincipal,
  action: ServerAction
): { allowed: true } | { allowed: false; status: 401 | 403; error: string } {
  if (action === 'read_catalog' || action === 'search_catalog') {
    return { allowed: true };
  }

  if (!principal.authenticated) {
    return {
      allowed: false,
      status: 401,
      error: 'Authentication required. Please sign in with your verified account.'
    };
  }

  if (action === 'manage_own_profile') {
    if (!principal.emailVerified) {
      return {
        allowed: false,
        status: 403,
        error: 'Verified email required to update profile bookmarks.'
      };
    }
    return { allowed: true };
  }

  // All database mutations and Google Sheets access are strictly OWNER-only
  if (!principal.isOwner || principal.role !== 'owner') {
    const roleLabel = principal.role === 'student' ? 'Agriculture Student' : 'Farmer';
    if (action === 'access_google_sheets') {
      return {
        allowed: false,
        status: 403,
        error: `Forbidden: Private Google Sheets access is restricted to verified Agrovya Owners. ${roleLabel} accounts do not have spreadsheet access.`
      };
    }
    return {
      allowed: false,
      status: 403,
      error: `Forbidden: ${roleLabel} accounts have read-only catalog access. Adding, editing, or deleting records requires verified Owner authorization.`
    };
  }

  return { allowed: true };
}

/**
 * Extracts and strictly validates a Google Spreadsheet ID or docs URL.
 */
export function sanitizeSpreadsheetIdInput(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const urlMatch = trimmed.match(/https:\/\/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9_\-]+)(?:[/?#]|$)/i);
  const candidate = urlMatch ? urlMatch[1] : trimmed;
  if (!SPREADSHEET_ID_REGEX.test(candidate)) {
    return null;
  }
  return candidate;
}

function clampString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  return trimmed.length > maxLen ? trimmed.slice(0, maxLen) : trimmed;
}

function clampOptionalString(value: unknown, maxLen: number): string | undefined {
  const s = clampString(value, maxLen);
  return s ? s : undefined;
}

export function validateCropPayload(body: unknown, pathId?: string): { ok: true; data: Crop } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid crop payload.' };
  }
  const raw = body as Record<string, unknown>;
  const id = clampString(pathId || raw.id || `crop-${Date.now()}`, 128);
  if (!isValidEntityId(id)) {
    return { ok: false, error: 'Crop ID must contain only alphanumeric characters, hyphens, or underscores.' };
  }
  if (pathId && raw.id && raw.id !== pathId) {
    return { ok: false, error: 'Crop ID in body does not match route parameter.' };
  }
  const commonName = clampString(raw.commonName, 150);
  if (!commonName) {
    return { ok: false, error: 'Crop commonName is required.' };
  }

  const nowIso = new Date().toISOString();
  const normalized = normalizeCropRecord({
    id,
    commonName,
    scientificName: clampString(raw.scientificName, 150),
    family: clampString(raw.family, 150) || 'Poaceae (Gramineae)',
    botanical_family: clampOptionalString(raw.botanical_family, 100),
    cropCategory: clampString(raw.cropCategory, 100),
    category: clampOptionalString(raw.category, 100),
    subcategory: clampOptionalString(raw.subcategory, 100),
    colour: clampString(raw.colour, 200),
    shape: clampString(raw.shape, 300),
    size: clampString(raw.size, 300),
    description: clampString(raw.description, 3000),
    imageUrl:
      clampOptionalString(raw.imageUrl, 350000) ||
      'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1200&q=80',
    seedImageUrl: clampOptionalString(raw.seedImageUrl, 350000),
    floweringImageUrl: clampOptionalString(raw.floweringImageUrl, 350000),
    matureImageUrl: clampOptionalString(raw.matureImageUrl, 350000),
    season: clampString(raw.season, 150),
    soilType: clampString(raw.soilType, 200),
    waterRequirement: clampString(raw.waterRequirement, 200),
    growthDuration: clampString(raw.growthDuration, 150),
    origin: clampOptionalString(raw.origin, 300),
    climate: clampOptionalString(raw.climate, 400),
    seedRate: clampOptionalString(raw.seedRate, 300),
    spacing: clampOptionalString(raw.spacing, 250),
    sowingTime: clampOptionalString(raw.sowingTime, 200),
    sowingMethod: clampOptionalString(raw.sowingMethod, 500),
    fertilizerRequirements: clampOptionalString(raw.fertilizerRequirements, 500),
    irrigation: clampOptionalString(raw.irrigation, 400),
    harvesting: clampOptionalString(raw.harvesting, 500),
    yield: clampOptionalString(raw.yield, 300),
    uses: clampOptionalString(raw.uses, 600),
    featured: Boolean(raw.featured),
    createdAt: clampOptionalString(raw.createdAt, 64) || nowIso,
    updatedAt: nowIso
  });

  return { ok: true, data: normalized };
}

export function validateCropPhotoPayload(
  body: unknown,
  cropId: string,
  photoId?: string
): { ok: true; data: CropPhoto } | { ok: false; error: string } {
  if (!isValidEntityId(cropId)) {
    return { ok: false, error: 'Invalid cropId.' };
  }
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid crop photo payload.' };
  }
  const raw = body as Record<string, unknown>;
  const id = clampString(photoId || raw.id || `photo-${Date.now()}`, 128);
  if (!isValidEntityId(id)) {
    return { ok: false, error: 'Invalid photo ID.' };
  }
  const imageUrl = clampString(raw.imageUrl, 350000);
  const caption = clampString(raw.caption, 150);
  if (!imageUrl || !caption) {
    return { ok: false, error: 'Photo imageUrl and caption are required.' };
  }
  return {
    ok: true,
    data: normalizeCropPhoto(
      {
        id,
        cropId,
        imageUrl,
        caption,
        notes: clampOptionalString(raw.notes, 500),
        isPrimaryCover: typeof raw.isPrimaryCover === 'boolean' ? raw.isPrimaryCover : undefined,
        order: typeof raw.order === 'number' && Number.isFinite(raw.order) ? raw.order : undefined,
        createdAt: clampOptionalString(raw.createdAt, 64),
        updatedAt: new Date().toISOString()
      },
      cropId
    )
  };
}

export function validatePestPayload(body: unknown, pathId?: string): { ok: true; data: Pest } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid pest payload.' };
  }
  const raw = body as Record<string, unknown>;
  const id = clampString(pathId || raw.id || `pest-${Date.now()}`, 128);
  if (!isValidEntityId(id)) return { ok: false, error: 'Invalid pest ID.' };
  const name = clampString(raw.name, 100);
  if (!name) return { ok: false, error: 'Pest name is required.' };
  const severity = raw.severity === 'Low' || raw.severity === 'High' ? raw.severity : 'Moderate';
  const affectedCrops = Array.isArray(raw.affectedCrops)
    ? raw.affectedCrops.filter((x): x is string => typeof x === 'string').map(s => s.trim().slice(0, 100)).filter(Boolean).slice(0, 30)
    : [];

  return {
    ok: true,
    data: {
      id,
      name,
      scientificName: clampString(raw.scientificName, 100),
      affectedCrops,
      symptoms: clampString(raw.symptoms, 1500),
      prevention: clampString(raw.prevention, 1500),
      controlMethod: clampString(raw.controlMethod, 1500),
      imageUrl: clampString(raw.imageUrl, 350000),
      severity,
      updatedAt: new Date().toISOString()
    }
  };
}

export function validateDiseasePayload(body: unknown, pathId?: string): { ok: true; data: Disease } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid disease payload.' };
  }
  const raw = body as Record<string, unknown>;
  const id = clampString(pathId || raw.id || `disease-${Date.now()}`, 128);
  if (!isValidEntityId(id)) return { ok: false, error: 'Invalid disease ID.' };
  const name = clampString(raw.name, 100);
  if (!name) return { ok: false, error: 'Disease name is required.' };
  const pathogenType =
    raw.pathogenType === 'Bacterial' || raw.pathogenType === 'Viral' || raw.pathogenType === 'Nematode'
      ? raw.pathogenType
      : 'Fungal';
  const affectedCrops = Array.isArray(raw.affectedCrops)
    ? raw.affectedCrops.filter((x): x is string => typeof x === 'string').map(s => s.trim().slice(0, 100)).filter(Boolean).slice(0, 30)
    : [];

  return {
    ok: true,
    data: {
      id,
      name,
      causalOrganism: clampString(raw.causalOrganism, 100),
      pathogenType,
      affectedCrops,
      symptoms: clampString(raw.symptoms, 1500),
      treatment: clampString(raw.treatment, 1500),
      prevention: clampString(raw.prevention, 1500),
      imageUrl: clampString(raw.imageUrl, 350000),
      updatedAt: new Date().toISOString()
    }
  };
}

export function validateTipPayload(body: unknown, pathId?: string): { ok: true; data: FarmingTip } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid farming tip payload.' };
  }
  const raw = body as Record<string, unknown>;
  const id = clampString(pathId || raw.id || `tip-${Date.now()}`, 128);
  if (!isValidEntityId(id)) return { ok: false, error: 'Invalid tip ID.' };
  const title = clampString(raw.title, 150);
  if (!title) return { ok: false, error: 'Farming tip title is required.' };
  const allowedCategories = ['Soil Health', 'Irrigation', 'Crop Rotation', 'Pest Management', 'Harvesting'] as const;
  const category = allowedCategories.includes(raw.category as any)
    ? (raw.category as FarmingTip['category'])
    : 'Soil Health';
  const targetAudience =
    raw.targetAudience === 'Farmers' || raw.targetAudience === 'Students' ? raw.targetAudience : 'All';

  return {
    ok: true,
    data: {
      id,
      title,
      category,
      summary: clampString(raw.summary, 500),
      fullGuide: clampString(raw.fullGuide, 5000),
      targetAudience,
      readTime: clampString(raw.readTime, 50) || '3 min read',
      imageUrl: clampOptionalString(raw.imageUrl, 350000),
      updatedAt: new Date().toISOString()
    }
  };
}

/**
 * Strips any sensitive or spreadsheet metadata before sending responses to public, farmer, or student callers.
 */
export function sanitizePublicResponse<T extends Record<string, unknown>>(obj: T): T {
  const blockedKeys = new Set([
    'spreadsheetId',
    'spreadsheetUrl',
    'serviceAccountEmail',
    'privateKey',
    'accessToken',
    'googleAccessToken'
  ]);
  const copy: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (!blockedKeys.has(k)) {
      copy[k] = v;
    }
  }
  return copy as T;
}
