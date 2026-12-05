import type { User } from 'firebase/auth';
import {
  Crop,
  CropPhoto,
  Disease,
  FarmingTip,
  HorticultureCropProfile,
  Pest,
  UserRole
} from '../types';
import type { AgroArticle } from '../data/agroMeta';
import type { CatalogAccessTier } from '../utils/accessControl';
import { getFirebaseIdToken } from './auth';

export interface ServerSessionStatus {
  authenticated: boolean;
  uid: string | null;
  email: string | null;
  emailVerified: boolean;
  role: UserRole | 'guest';
  isOwner: boolean;
  permissions: {
    canReadCatalog: boolean;
    canSearchCatalog: boolean;
    canReadFullKnowledge?: boolean;
    canAccessFarmingResources: boolean;
    canAccessEducationalResources: boolean;
    canManageOwnProfile: boolean;
    canWriteDatabase: boolean;
  };
}

export interface ServerCatalogPayload {
  crops: Crop[];
  pests: Pest[];
  diseases: Disease[];
  tips: FarmingTip[];
  cropPhotos: Record<string, CropPhoto[]>;
  updatedAt: string;
  accessTier?: CatalogAccessTier;
}

async function optionalAuthHeaders(userOverride?: User | null): Promise<Record<string, string>> {
  const idToken = await getFirebaseIdToken(false, userOverride);
  return idToken ? { Authorization: `Bearer ${idToken}` } : {};
}

async function requireAuthHeaders(): Promise<Record<string, string>> {
  const idToken = await getFirebaseIdToken();
  if (!idToken) {
    throw new Error('Authentication required. Please sign in with your AgroVya account.');
  }
  return {
    Authorization: `Bearer ${idToken}`,
    'Content-Type': 'application/json'
  };
}

async function parseJsonOrThrow<T>(res: Response): Promise<T> {
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((body as any)?.error || `Request denied (${res.status})`);
  }
  return body as T;
}

export async function fetchServerSession(userOverride?: User | null): Promise<ServerSessionStatus | null> {
  try {
    const headers = await optionalAuthHeaders(userOverride);
    const res = await fetch('/api/auth/me', { headers });
    if (!res.ok) return null;
    return (await res.json()) as ServerSessionStatus;
  } catch {
    return null;
  }
}

export async function fetchServerCatalog(userOverride?: User | null): Promise<ServerCatalogPayload | null> {
  try {
    const headers = await optionalAuthHeaders(userOverride);
    const res = await fetch('/api/catalog', { headers });
    if (!res.ok) return null;
    return (await res.json()) as ServerCatalogPayload;
  } catch {
    return null;
  }
}

export async function fetchHorticultureCatalog(userOverride?: User | null): Promise<{
  profiles: HorticultureCropProfile[];
  accessTier: CatalogAccessTier;
} | null> {
  try {
    const headers = await optionalAuthHeaders(userOverride);
    const res = await fetch('/api/horticulture', { headers });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      profiles: HorticultureCropProfile[];
      accessTier?: CatalogAccessTier;
    };
    return {
      profiles: data.profiles || [],
      accessTier: data.accessTier === 'full' ? 'full' : 'public'
    };
  } catch {
    return null;
  }
}

export async function fetchAgroArticles(userOverride?: User | null): Promise<{
  articles: AgroArticle[];
  accessTier: CatalogAccessTier;
} | null> {
  try {
    const headers = await optionalAuthHeaders(userOverride);
    const res = await fetch('/api/articles', { headers });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      articles: AgroArticle[];
      accessTier?: CatalogAccessTier;
    };
    return {
      articles: data.articles || [],
      accessTier: data.accessTier === 'full' ? 'full' : 'public'
    };
  } catch {
    return null;
  }
}

export async function fetchFullCrop(cropId: string): Promise<{
  crop: Crop;
  photos: CropPhoto[];
}> {
  const headers = await requireAuthHeaders();
  const res = await fetch(`/api/crops/${encodeURIComponent(cropId)}/full`, { headers });
  return parseJsonOrThrow<{ crop: Crop; photos: CropPhoto[] }>(res);
}

export async function fetchFullHorticultureProfile(
  profileId: string
): Promise<HorticultureCropProfile> {
  const headers = await requireAuthHeaders();
  const res = await fetch(`/api/horticulture/${encodeURIComponent(profileId)}/full`, { headers });
  const data = await parseJsonOrThrow<{ profile: HorticultureCropProfile }>(res);
  return data.profile;
}

export async function fetchFullPest(pestId: string): Promise<Pest> {
  const headers = await requireAuthHeaders();
  const res = await fetch(`/api/pests/${encodeURIComponent(pestId)}/full`, { headers });
  const data = await parseJsonOrThrow<{ pest: Pest }>(res);
  return data.pest;
}

export async function fetchFullDisease(diseaseId: string): Promise<Disease> {
  const headers = await requireAuthHeaders();
  const res = await fetch(`/api/diseases/${encodeURIComponent(diseaseId)}/full`, { headers });
  const data = await parseJsonOrThrow<{ disease: Disease }>(res);
  return data.disease;
}

export async function fetchFullTip(tipId: string): Promise<FarmingTip> {
  const headers = await requireAuthHeaders();
  const res = await fetch(`/api/tips/${encodeURIComponent(tipId)}/full`, { headers });
  const data = await parseJsonOrThrow<{ tip: FarmingTip }>(res);
  return data.tip;
}

export async function fetchFullArticle(articleId: string): Promise<AgroArticle> {
  const headers = await requireAuthHeaders();
  const res = await fetch(`/api/articles/${encodeURIComponent(articleId)}/full`, { headers });
  const data = await parseJsonOrThrow<{ article: AgroArticle }>(res);
  return data.article;
}

export async function updateServerStudyRole(role: 'farmer' | 'student' | 'researcher'): Promise<void> {
  const headers = await requireAuthHeaders();
  const res = await fetch('/api/profile/role', {
    method: 'PUT',
    headers,
    body: JSON.stringify({ role })
  });
  await parseJsonOrThrow(res);
}

export async function saveCropToApi(crop: Crop, isUpdate: boolean): Promise<Crop> {
  const headers = await requireAuthHeaders();
  const url = isUpdate ? `/api/crops/${encodeURIComponent(crop.id)}` : '/api/crops';
  const res = await fetch(url, {
    method: isUpdate ? 'PUT' : 'POST',
    headers,
    body: JSON.stringify(crop)
  });
  const data = await parseJsonOrThrow<{ crop: Crop }>(res);
  return data.crop;
}

export async function deleteCropFromApi(cropId: string): Promise<void> {
  const headers = await requireAuthHeaders();
  const res = await fetch(`/api/crops/${encodeURIComponent(cropId)}`, {
    method: 'DELETE',
    headers
  });
  await parseJsonOrThrow(res);
}

export async function saveCropPhotoToApi(
  cropId: string,
  photo: CropPhoto,
  isUpdate: boolean
): Promise<CropPhoto> {
  const headers = await requireAuthHeaders();
  const url = isUpdate
    ? `/api/crops/${encodeURIComponent(cropId)}/photos/${encodeURIComponent(photo.id)}`
    : `/api/crops/${encodeURIComponent(cropId)}/photos`;
  const res = await fetch(url, {
    method: isUpdate ? 'PUT' : 'POST',
    headers,
    body: JSON.stringify(photo)
  });
  const data = await parseJsonOrThrow<{ photo: CropPhoto }>(res);
  return data.photo;
}

export async function deleteCropPhotoFromApi(cropId: string, photoId: string): Promise<void> {
  const headers = await requireAuthHeaders();
  const res = await fetch(
    `/api/crops/${encodeURIComponent(cropId)}/photos/${encodeURIComponent(photoId)}`,
    { method: 'DELETE', headers }
  );
  await parseJsonOrThrow(res);
}

export async function savePestToApi(pest: Pest, isUpdate: boolean): Promise<Pest> {
  const headers = await requireAuthHeaders();
  const url = isUpdate ? `/api/pests/${encodeURIComponent(pest.id)}` : '/api/pests';
  const res = await fetch(url, {
    method: isUpdate ? 'PUT' : 'POST',
    headers,
    body: JSON.stringify(pest)
  });
  const data = await parseJsonOrThrow<{ pest: Pest }>(res);
  return data.pest;
}

export async function deletePestFromApi(pestId: string): Promise<void> {
  const headers = await requireAuthHeaders();
  const res = await fetch(`/api/pests/${encodeURIComponent(pestId)}`, { method: 'DELETE', headers });
  await parseJsonOrThrow(res);
}

export async function saveDiseaseToApi(disease: Disease, isUpdate: boolean): Promise<Disease> {
  const headers = await requireAuthHeaders();
  const url = isUpdate ? `/api/diseases/${encodeURIComponent(disease.id)}` : '/api/diseases';
  const res = await fetch(url, {
    method: isUpdate ? 'PUT' : 'POST',
    headers,
    body: JSON.stringify(disease)
  });
  const data = await parseJsonOrThrow<{ disease: Disease }>(res);
  return data.disease;
}

export async function deleteDiseaseFromApi(diseaseId: string): Promise<void> {
  const headers = await requireAuthHeaders();
  const res = await fetch(`/api/diseases/${encodeURIComponent(diseaseId)}`, {
    method: 'DELETE',
    headers
  });
  await parseJsonOrThrow(res);
}

export async function saveTipToApi(tip: FarmingTip, isUpdate: boolean): Promise<FarmingTip> {
  const headers = await requireAuthHeaders();
  const url = isUpdate ? `/api/tips/${encodeURIComponent(tip.id)}` : '/api/tips';
  const res = await fetch(url, {
    method: isUpdate ? 'PUT' : 'POST',
    headers,
    body: JSON.stringify(tip)
  });
  const data = await parseJsonOrThrow<{ tip: FarmingTip }>(res);
  return data.tip;
}

export async function deleteTipFromApi(tipId: string): Promise<void> {
  const headers = await requireAuthHeaders();
  const res = await fetch(`/api/tips/${encodeURIComponent(tipId)}`, { method: 'DELETE', headers });
  await parseJsonOrThrow(res);
}
