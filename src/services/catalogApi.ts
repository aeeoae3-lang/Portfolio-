import { Crop, CropPhoto, Disease, FarmingTip, Pest, UserRole } from '../types';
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
    canAccessFarmingResources: boolean;
    canAccessEducationalResources: boolean;
    canManageOwnProfile: boolean;
    canWriteDatabase: boolean;
    canAccessGoogleSheets: boolean;
  };
}

export interface ServerCatalogPayload {
  crops: Crop[];
  pests: Pest[];
  diseases: Disease[];
  tips: FarmingTip[];
  cropPhotos: Record<string, CropPhoto[]>;
  updatedAt: string;
}

async function requireAuthHeaders(): Promise<Record<string, string>> {
  const idToken = await getFirebaseIdToken();
  if (!idToken) {
    throw new Error('Authentication required. Please sign in with your verified account.');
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

export async function fetchServerSession(): Promise<ServerSessionStatus | null> {
  try {
    const idToken = await getFirebaseIdToken();
    const res = await fetch('/api/auth/me', {
      headers: idToken ? { Authorization: `Bearer ${idToken}` } : {}
    });
    if (!res.ok) return null;
    return (await res.json()) as ServerSessionStatus;
  } catch {
    return null;
  }
}

export async function fetchServerCatalog(): Promise<ServerCatalogPayload | null> {
  try {
    const res = await fetch('/api/catalog');
    if (!res.ok) return null;
    return (await res.json()) as ServerCatalogPayload;
  } catch {
    return null;
  }
}

export async function updateServerStudyRole(role: 'farmer' | 'student'): Promise<void> {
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
