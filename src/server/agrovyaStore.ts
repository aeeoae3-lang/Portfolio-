import fs from 'node:fs';
import path from 'node:path';
import type { Crop, CropPhoto, Disease, FarmingTip, Pest, UserRole } from '../types/index.ts';
import { INITIAL_CROPS, INITIAL_DISEASES, INITIAL_PESTS, INITIAL_TIPS } from '../data/seedData.ts';
import { mergeAndNormalizeCrops, normalizeCropRecord } from '../utils/cropCategories.ts';
import { filterPhotosByCropId, normalizeCropPhoto } from '../utils/cropGallery.ts';

const DATA_DIR = path.resolve(process.cwd(), '.agrovya-data');
const CATALOG_FILE = path.join(DATA_DIR, 'catalog.json');
const PRIVATE_SHEETS_FILE = path.join(DATA_DIR, 'private-sheets.json');
const ROLES_FILE = path.join(DATA_DIR, 'user-roles.json');

export interface ServerCatalogState {
  crops: Crop[];
  pests: Pest[];
  diseases: Disease[];
  tips: FarmingTip[];
  cropPhotos: Record<string, CropPhoto[]>;
  deletedCropIds: string[];
  deletedPestIds: string[];
  deletedDiseaseIds: string[];
  deletedTipIds: string[];
  updatedAt: string;
}

export interface PrivateSheetsConfig {
  spreadsheetId: string | null;
  spreadsheetUrl: string | null;
  lastSyncedAt: string | null;
  updatedByEmail: string | null;
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  }
}

function atomicWriteJson(filePath: string, data: unknown): void {
  ensureDataDir();
  const tmpPath = `${filePath}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), { encoding: 'utf8', mode: 0o600 });
  fs.renameSync(tmpPath, filePath);
}

let catalogCache: ServerCatalogState | null = null;
let privateSheetsCache: PrivateSheetsConfig | null = null;
let userRolesCache: Record<string, UserRole> | null = null;

function buildInitialCatalog(): ServerCatalogState {
  return {
    crops: mergeAndNormalizeCrops([], INITIAL_CROPS),
    pests: [...INITIAL_PESTS],
    diseases: [...INITIAL_DISEASES],
    tips: [...INITIAL_TIPS],
    cropPhotos: {},
    deletedCropIds: [],
    deletedPestIds: [],
    deletedDiseaseIds: [],
    deletedTipIds: [],
    updatedAt: new Date().toISOString()
  };
}

export function getCatalogState(): ServerCatalogState {
  if (catalogCache) return catalogCache;

  try {
    if (fs.existsSync(CATALOG_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(CATALOG_FILE, 'utf8')) as Partial<ServerCatalogState>;
      const deletedCrops = new Set(Array.isArray(parsed.deletedCropIds) ? parsed.deletedCropIds : []);
      const deletedPests = new Set(Array.isArray(parsed.deletedPestIds) ? parsed.deletedPestIds : []);
      const deletedDiseases = new Set(Array.isArray(parsed.deletedDiseaseIds) ? parsed.deletedDiseaseIds : []);
      const deletedTips = new Set(Array.isArray(parsed.deletedTipIds) ? parsed.deletedTipIds : []);

      const crops = mergeAndNormalizeCrops(
        Array.isArray(parsed.crops) ? parsed.crops : [],
        INITIAL_CROPS
      ).filter(c => !deletedCrops.has(c.id));

      catalogCache = {
        crops,
        pests: (Array.isArray(parsed.pests) && parsed.pests.length > 0 ? parsed.pests : INITIAL_PESTS).filter(
          p => !deletedPests.has(p.id)
        ),
        diseases: (
          Array.isArray(parsed.diseases) && parsed.diseases.length > 0 ? parsed.diseases : INITIAL_DISEASES
        ).filter(d => !deletedDiseases.has(d.id)),
        tips: (Array.isArray(parsed.tips) && parsed.tips.length > 0 ? parsed.tips : INITIAL_TIPS).filter(
          t => !deletedTips.has(t.id)
        ),
        cropPhotos: parsed.cropPhotos && typeof parsed.cropPhotos === 'object' ? parsed.cropPhotos : {},
        deletedCropIds: Array.from(deletedCrops),
        deletedPestIds: Array.from(deletedPests),
        deletedDiseaseIds: Array.from(deletedDiseases),
        deletedTipIds: Array.from(deletedTips),
        updatedAt: parsed.updatedAt || new Date().toISOString()
      };
      return catalogCache;
    }
  } catch (err) {
    console.warn('Initializing fresh server catalog state:', err);
  }

  catalogCache = buildInitialCatalog();
  atomicWriteJson(CATALOG_FILE, catalogCache);
  return catalogCache;
}

function saveCatalogState(next: ServerCatalogState): ServerCatalogState {
  next.updatedAt = new Date().toISOString();
  catalogCache = next;
  atomicWriteJson(CATALOG_FILE, next);
  return next;
}

export function upsertCropInStore(crop: Crop): Crop {
  const state = getCatalogState();
  const clean = normalizeCropRecord(crop);
  const exists = state.crops.some(c => c.id === clean.id);
  const nextCrops = exists
    ? state.crops.map(c => (c.id === clean.id ? clean : c))
    : [clean, ...state.crops];

  saveCatalogState({
    ...state,
    crops: nextCrops,
    deletedCropIds: state.deletedCropIds.filter(id => id !== clean.id)
  });
  return clean;
}

export function deleteCropFromStore(cropId: string): boolean {
  const state = getCatalogState();
  const existed = state.crops.some(c => c.id === cropId);
  const nextPhotos = { ...state.cropPhotos };
  delete nextPhotos[cropId];

  const deletedSet = new Set(state.deletedCropIds);
  deletedSet.add(cropId);

  saveCatalogState({
    ...state,
    crops: state.crops.filter(c => c.id !== cropId),
    cropPhotos: nextPhotos,
    deletedCropIds: Array.from(deletedSet)
  });
  return existed;
}

export function upsertCropPhotoInStore(cropId: string, photo: CropPhoto): CropPhoto {
  const state = getCatalogState();
  const clean = normalizeCropPhoto(photo, cropId);
  const currentList = filterPhotosByCropId(state.cropPhotos[cropId] || [], cropId);
  const exists = currentList.some(p => p.id === clean.id);
  const nextList = exists
    ? currentList.map(p => (p.id === clean.id ? clean : p))
    : [...currentList, clean];

  saveCatalogState({
    ...state,
    cropPhotos: {
      ...state.cropPhotos,
      [cropId]: nextList
    }
  });
  return clean;
}

export function deleteCropPhotoFromStore(cropId: string, photoId: string): boolean {
  const state = getCatalogState();
  const currentList = filterPhotosByCropId(state.cropPhotos[cropId] || [], cropId);
  const nextList = currentList.filter(p => p.id !== photoId);
  if (nextList.length === currentList.length) return false;

  saveCatalogState({
    ...state,
    cropPhotos: {
      ...state.cropPhotos,
      [cropId]: nextList
    }
  });
  return true;
}

export function upsertPestInStore(pest: Pest): Pest {
  const state = getCatalogState();
  const exists = state.pests.some(p => p.id === pest.id);
  const nextPests = exists
    ? state.pests.map(p => (p.id === pest.id ? pest : p))
    : [pest, ...state.pests];
  saveCatalogState({
    ...state,
    pests: nextPests,
    deletedPestIds: state.deletedPestIds.filter(id => id !== pest.id)
  });
  return pest;
}

export function deletePestFromStore(pestId: string): boolean {
  const state = getCatalogState();
  const existed = state.pests.some(p => p.id === pestId);
  const deletedSet = new Set(state.deletedPestIds);
  deletedSet.add(pestId);
  saveCatalogState({
    ...state,
    pests: state.pests.filter(p => p.id !== pestId),
    deletedPestIds: Array.from(deletedSet)
  });
  return existed;
}

export function upsertDiseaseInStore(disease: Disease): Disease {
  const state = getCatalogState();
  const exists = state.diseases.some(d => d.id === disease.id);
  const nextDiseases = exists
    ? state.diseases.map(d => (d.id === disease.id ? disease : d))
    : [disease, ...state.diseases];
  saveCatalogState({
    ...state,
    diseases: nextDiseases,
    deletedDiseaseIds: state.deletedDiseaseIds.filter(id => id !== disease.id)
  });
  return disease;
}

export function deleteDiseaseFromStore(diseaseId: string): boolean {
  const state = getCatalogState();
  const existed = state.diseases.some(d => d.id === diseaseId);
  const deletedSet = new Set(state.deletedDiseaseIds);
  deletedSet.add(diseaseId);
  saveCatalogState({
    ...state,
    diseases: state.diseases.filter(d => d.id !== diseaseId),
    deletedDiseaseIds: Array.from(deletedSet)
  });
  return existed;
}

export function upsertTipInStore(tip: FarmingTip): FarmingTip {
  const state = getCatalogState();
  const exists = state.tips.some(t => t.id === tip.id);
  const nextTips = exists
    ? state.tips.map(t => (t.id === tip.id ? tip : t))
    : [tip, ...state.tips];
  saveCatalogState({
    ...state,
    tips: nextTips,
    deletedTipIds: state.deletedTipIds.filter(id => id !== tip.id)
  });
  return tip;
}

export function deleteTipFromStore(tipId: string): boolean {
  const state = getCatalogState();
  const existed = state.tips.some(t => t.id === tipId);
  const deletedSet = new Set(state.deletedTipIds);
  deletedSet.add(tipId);
  saveCatalogState({
    ...state,
    tips: state.tips.filter(t => t.id !== tipId),
    deletedTipIds: Array.from(deletedSet)
  });
  return existed;
}

export function mergeSheetDataIntoStore(data: {
  crops: Crop[];
  pests: Pest[];
  diseases: Disease[];
  tips: FarmingTip[];
}): ServerCatalogState {
  const state = getCatalogState();
  const deletedCrops = new Set(state.deletedCropIds);
  const deletedPests = new Set(state.deletedPestIds);
  const deletedDiseases = new Set(state.deletedDiseaseIds);
  const deletedTips = new Set(state.deletedTipIds);

  const nextCrops =
    data.crops.length > 0
      ? mergeAndNormalizeCrops(data.crops, state.crops).filter(c => !deletedCrops.has(c.id))
      : state.crops;

  const mergeList = <T extends { id: string }>(incoming: T[], existing: T[], deleted: Set<string>): T[] => {
    if (incoming.length === 0) return existing;
    const byId = new Map<string, T>();
    for (const item of existing) {
      if (!deleted.has(item.id)) byId.set(item.id, item);
    }
    for (const item of incoming) {
      if (!deleted.has(item.id)) byId.set(item.id, item);
    }
    return Array.from(byId.values());
  };

  return saveCatalogState({
    ...state,
    crops: nextCrops,
    pests: mergeList(data.pests, state.pests, deletedPests),
    diseases: mergeList(data.diseases, state.diseases, deletedDiseases),
    tips: mergeList(data.tips, state.tips, deletedTips)
  });
}

// PRIVATE GOOGLE SHEETS SERVER-ONLY CONFIGURATION
export function getPrivateSheetsConfig(): PrivateSheetsConfig {
  if (privateSheetsCache) return privateSheetsCache;

  const envSheetId = process.env.AGROVYA_GOOGLE_SHEET_ID?.trim() || null;
  try {
    if (fs.existsSync(PRIVATE_SHEETS_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(PRIVATE_SHEETS_FILE, 'utf8')) as Partial<PrivateSheetsConfig>;
      const resolvedId = parsed.spreadsheetId || envSheetId;
      privateSheetsCache = {
        spreadsheetId: resolvedId || null,
        spreadsheetUrl:
          parsed.spreadsheetUrl ||
          (resolvedId ? `https://docs.google.com/spreadsheets/d/${resolvedId}/edit` : null),
        lastSyncedAt: parsed.lastSyncedAt || null,
        updatedByEmail: parsed.updatedByEmail || null
      };
      return privateSheetsCache;
    }
  } catch (err) {
    console.warn('Could not read private sheets config:', err);
  }

  privateSheetsCache = {
    spreadsheetId: envSheetId,
    spreadsheetUrl: envSheetId ? `https://docs.google.com/spreadsheets/d/${envSheetId}/edit` : null,
    lastSyncedAt: null,
    updatedByEmail: null
  };
  return privateSheetsCache;
}

export function savePrivateSheetsConfig(config: PrivateSheetsConfig): PrivateSheetsConfig {
  privateSheetsCache = config;
  atomicWriteJson(PRIVATE_SHEETS_FILE, config);
  return config;
}

// SERVER-SIDE NON-OWNER ROLE PREFERENCES (Farmer vs Student ONLY, never Owner)
export function getSavedUserStudyRole(uid: string): UserRole | null {
  if (!userRolesCache) {
    try {
      if (fs.existsSync(ROLES_FILE)) {
        userRolesCache = JSON.parse(fs.readFileSync(ROLES_FILE, 'utf8')) as Record<string, UserRole>;
      } else {
        userRolesCache = {};
      }
    } catch {
      userRolesCache = {};
    }
  }
  const role = userRolesCache[uid];
  return role === 'student' ? 'student' : role === 'farmer' ? 'farmer' : null;
}

export function saveUserStudyRole(uid: string, role: 'farmer' | 'student'): UserRole {
  getSavedUserStudyRole(uid);
  const next: Record<string, UserRole> = { ...(userRolesCache || {}), [uid]: role };
  userRolesCache = next;
  atomicWriteJson(ROLES_FILE, next);
  return role;
}
