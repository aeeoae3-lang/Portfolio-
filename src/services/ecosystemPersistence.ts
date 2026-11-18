import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  setDoc,
  where
} from 'firebase/firestore';
import { auth, db } from './auth';
import {
  OperationType,
  handleFirestoreError,
  isFirestoreQuotaError,
  isFirestoreQuotaExhausted,
  markFirestoreQuotaExhausted
} from './firestore';
import type {
  FarmRecord,
  FarmRecordType,
  ResearchNote,
  SoilReport,
  StudentRecord,
  StudentRecordType
} from '../types';

const VALID_ID_REGEX = /^[a-zA-Z0-9_\-]+$/;

function clampStr(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  const trimmed = val.trim();
  return trimmed.length > maxLen ? trimmed.slice(0, maxLen) : trimmed;
}

function clampNumber(val: unknown, min: number, max: number, fallback: number = 0): number {
  const num = typeof val === 'number' ? val : Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, Number(num.toFixed(4))));
}

export function createEntityId(prefix: string): string {
  const cleanPrefix = prefix.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24) || 'rec';
  const rand = Math.random().toString(36).slice(2, 8);
  return `${cleanPrefix}-${Date.now()}-${rand}`;
}

export function isValidFirestoreId(id: string): boolean {
  return typeof id === 'string' && id.length > 0 && id.length <= 128 && VALID_ID_REGEX.test(id);
}

// ============================================================================
// LOCAL CACHE HELPERS (Quota-resilient + offline / guest scratchpad support)
// ============================================================================
function storageKey(prefix: string, uid: string): string {
  return `${prefix}_${uid || 'guest'}`;
}

export function readLocalCollection<T>(prefix: string, uid: string): T[] {
  try {
    const raw = localStorage.getItem(storageKey(prefix, uid));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export function writeLocalCollection<T>(prefix: string, uid: string, items: T[]): void {
  try {
    localStorage.setItem(storageKey(prefix, uid), JSON.stringify(items));
  } catch {
    // ignore storage limits
  }
}

const FARM_CACHE_PREFIX = 'agrovya_farm_records';
const SOIL_CACHE_PREFIX = 'agrovya_soil_reports';
const STUDENT_CACHE_PREFIX = 'agrovya_student_records';
const RESEARCH_CACHE_PREFIX = 'agrovya_research_notes';

function sortByUpdatedDesc<T extends { updatedAt?: string; createdAt?: string }>(items: T[]): T[] {
  return [...items].sort((a, b) =>
    (b.updatedAt || b.createdAt || '').localeCompare(a.updatedAt || a.createdAt || '')
  );
}

// ============================================================================
// SANITIZERS (Synchronized verbatim with firebase-blueprint.json & firestore.rules)
// ============================================================================
const VALID_FARM_TYPES: ReadonlySet<FarmRecordType> = new Set([
  'diary',
  'expense',
  'rotation',
  'calendar',
  'profit_plan',
  'mandi_log'
]);

export function sanitizeFarmRecord(raw: Partial<FarmRecord>, uid: string): FarmRecord {
  const nowIso = new Date().toISOString().slice(0, 64);
  const id = isValidFirestoreId(raw.id || '') ? (raw.id as string) : createEntityId('farm');
  const recordType: FarmRecordType = VALID_FARM_TYPES.has(raw.recordType as FarmRecordType)
    ? (raw.recordType as FarmRecordType)
    : 'diary';

  return {
    id,
    userId: clampStr(uid, 128),
    recordType,
    title: clampStr(raw.title, 150) || 'Farm Log Entry',
    cropName: clampStr(raw.cropName, 120),
    season: clampStr(raw.season, 60),
    date: clampStr(raw.date, 40) || nowIso.slice(0, 10),
    status: clampStr(raw.status, 60) || 'Planned',
    amountInr: clampNumber(raw.amountInr, 0, 1000000000, 0),
    notes: clampStr(raw.notes, 2000),
    metricsJson: clampStr(raw.metricsJson, 4000),
    createdAt: clampStr(raw.createdAt, 64) || nowIso,
    updatedAt: nowIso
  };
}

export function sanitizeSoilReport(raw: Partial<SoilReport>, uid: string): SoilReport {
  const nowIso = new Date().toISOString().slice(0, 64);
  const id = isValidFirestoreId(raw.id || '') ? (raw.id as string) : createEntityId('soil');

  return {
    id,
    userId: clampStr(uid, 128),
    plotName: clampStr(raw.plotName, 120) || 'Main Plot',
    sampleDate: clampStr(raw.sampleDate, 40) || nowIso.slice(0, 10),
    soilType: clampStr(raw.soilType, 80) || 'Black Cotton Soil (Vertisol)',
    ph: clampNumber(raw.ph, 0, 14, 7.0),
    ec: clampNumber(raw.ec, 0, 50, 0.45),
    nitrogenKgHa: clampNumber(raw.nitrogenKgHa, 0, 5000, 240),
    phosphorusKgHa: clampNumber(raw.phosphorusKgHa, 0, 2000, 18),
    potassiumKgHa: clampNumber(raw.potassiumKgHa, 0, 5000, 210),
    organicCarbonPct: clampNumber(raw.organicCarbonPct, 0, 25, 0.52),
    recommendationsSummary: clampStr(raw.recommendationsSummary, 2000),
    createdAt: clampStr(raw.createdAt, 64) || nowIso,
    updatedAt: nowIso
  };
}

const VALID_STUDENT_TYPES: ReadonlySet<StudentRecordType> = new Set([
  'study_note',
  'practical_record',
  'quiz_attempt'
]);

export function sanitizeStudentRecord(raw: Partial<StudentRecord>, uid: string): StudentRecord {
  const nowIso = new Date().toISOString().slice(0, 64);
  const id = isValidFirestoreId(raw.id || '') ? (raw.id as string) : createEntityId('stud');
  const recordType: StudentRecordType = VALID_STUDENT_TYPES.has(raw.recordType as StudentRecordType)
    ? (raw.recordType as StudentRecordType)
    : 'study_note';

  return {
    id,
    userId: clampStr(uid, 128),
    recordType,
    title: clampStr(raw.title, 150) || 'Agronomy Note',
    subject: clampStr(raw.subject, 100) || 'Agronomy',
    content: clampStr(raw.content, 5000),
    observationData: clampStr(raw.observationData, 2000),
    scorePct: clampNumber(raw.scorePct, 0, 100, 0),
    topic: clampStr(raw.topic, 100),
    completedAt: clampStr(raw.completedAt, 64) || nowIso.slice(0, 10),
    createdAt: clampStr(raw.createdAt, 64) || nowIso,
    updatedAt: nowIso
  };
}

export function sanitizeResearchNote(raw: Partial<ResearchNote>, uid: string): ResearchNote {
  const nowIso = new Date().toISOString().slice(0, 64);
  const id = isValidFirestoreId(raw.id || '') ? (raw.id as string) : createEntityId('res');
  const status = raw.status === 'review' || raw.status === 'archived' ? raw.status : 'draft';
  const tags = Array.isArray(raw.tags)
    ? raw.tags
        .filter((t): t is string => typeof t === 'string')
        .map(t => clampStr(t, 50))
        .filter(Boolean)
        .slice(0, 15)
    : [];

  return {
    id,
    userId: clampStr(uid, 128),
    title: clampStr(raw.title, 200) || 'Research Abstract Note',
    domain: clampStr(raw.domain, 100) || 'Agronomy & Crop Science',
    citationRef: clampStr(raw.citationRef, 500),
    hypothesisOrSummary: clampStr(raw.hypothesisOrSummary, 4000),
    tags,
    status,
    createdAt: clampStr(raw.createdAt, 64) || nowIso,
    updatedAt: nowIso
  };
}

// ============================================================================
// GENERIC USER-SCOPED SUBSCRIPTION & MUTATIONS
// ============================================================================
function subscribeUserCollection<T extends { id: string; userId: string; updatedAt?: string; createdAt?: string }>(
  collectionName: string,
  cachePrefix: string,
  uid: string,
  onData: (items: T[]) => void,
  onError?: (err: Error) => void
): () => void {
  const cached = sortByUpdatedDesc(readLocalCollection<T>(cachePrefix, uid));
  onData(cached);

  if (!uid || uid === 'guest' || !auth.currentUser || isFirestoreQuotaExhausted()) {
    return () => {};
  }

  const q = query(collection(db, collectionName), where('userId', '==', uid));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: T[] = [];
      snapshot.forEach((docSnap) => {
        items.push({ ...(docSnap.data() as T), id: docSnap.id });
      });
      const sorted = sortByUpdatedDesc(items);
      writeLocalCollection(cachePrefix, uid, sorted);
      onData(sorted);
    },
    (error) => {
      if (isFirestoreQuotaError(error)) {
        markFirestoreQuotaExhausted(collectionName);
        return;
      }
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.LIST, collectionName);
      }
    }
  );
}

async function saveUserDocument<T extends { id: string; userId: string }>(
  collectionName: string,
  cachePrefix: string,
  uid: string,
  sanitized: T
): Promise<{ item: T; savedRemote: boolean }> {
  const existing = readLocalCollection<T>(cachePrefix, uid);
  const existsIdx = existing.findIndex((x) => x.id === sanitized.id);
  const next =
    existsIdx >= 0
      ? existing.map((x, i) => (i === existsIdx ? sanitized : x))
      : [sanitized, ...existing];
  writeLocalCollection(cachePrefix, uid, next);

  if (!uid || uid === 'guest' || !auth.currentUser || isFirestoreQuotaExhausted()) {
    return { item: sanitized, savedRemote: false };
  }

  const path = `${collectionName}/${sanitized.id}`;
  try {
    await setDoc(doc(db, collectionName, sanitized.id), sanitized);
    return { item: sanitized, savedRemote: true };
  } catch (error) {
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted(path);
      return { item: sanitized, savedRemote: false };
    }
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

async function deleteUserDocument<T extends { id: string }>(
  collectionName: string,
  cachePrefix: string,
  uid: string,
  recordId: string
): Promise<{ deletedRemote: boolean }> {
  const existing = readLocalCollection<T>(cachePrefix, uid);
  writeLocalCollection(
    cachePrefix,
    uid,
    existing.filter((x) => x.id !== recordId)
  );

  if (!uid || uid === 'guest' || !auth.currentUser || isFirestoreQuotaExhausted()) {
    return { deletedRemote: false };
  }

  const path = `${collectionName}/${recordId}`;
  try {
    await deleteDoc(doc(db, collectionName, recordId));
    return { deletedRemote: true };
  } catch (error) {
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted(path);
      return { deletedRemote: false };
    }
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ============================================================================
// EXPORTED DOMAIN API
// ============================================================================
export const subscribeToFarmRecords = (
  uid: string,
  onData: (items: FarmRecord[]) => void,
  onError?: (err: Error) => void
) => subscribeUserCollection<FarmRecord>('farmRecords', FARM_CACHE_PREFIX, uid, onData, onError);

export const saveFarmRecord = (uid: string, raw: Partial<FarmRecord>) =>
  saveUserDocument('farmRecords', FARM_CACHE_PREFIX, uid, sanitizeFarmRecord(raw, uid || 'guest'));

export const deleteFarmRecord = (uid: string, recordId: string) =>
  deleteUserDocument<FarmRecord>('farmRecords', FARM_CACHE_PREFIX, uid, recordId);

export const subscribeToSoilReports = (
  uid: string,
  onData: (items: SoilReport[]) => void,
  onError?: (err: Error) => void
) => subscribeUserCollection<SoilReport>('soilReports', SOIL_CACHE_PREFIX, uid, onData, onError);

export const saveSoilReport = (uid: string, raw: Partial<SoilReport>) =>
  saveUserDocument('soilReports', SOIL_CACHE_PREFIX, uid, sanitizeSoilReport(raw, uid || 'guest'));

export const deleteSoilReport = (uid: string, reportId: string) =>
  deleteUserDocument<SoilReport>('soilReports', SOIL_CACHE_PREFIX, uid, reportId);

export const subscribeToStudentRecords = (
  uid: string,
  onData: (items: StudentRecord[]) => void,
  onError?: (err: Error) => void
) => subscribeUserCollection<StudentRecord>('studentRecords', STUDENT_CACHE_PREFIX, uid, onData, onError);

export const saveStudentRecord = (uid: string, raw: Partial<StudentRecord>) =>
  saveUserDocument(
    'studentRecords',
    STUDENT_CACHE_PREFIX,
    uid,
    sanitizeStudentRecord(raw, uid || 'guest')
  );

export const deleteStudentRecord = (uid: string, recordId: string) =>
  deleteUserDocument<StudentRecord>('studentRecords', STUDENT_CACHE_PREFIX, uid, recordId);

export const subscribeToResearchNotes = (
  uid: string,
  onData: (items: ResearchNote[]) => void,
  onError?: (err: Error) => void
) => subscribeUserCollection<ResearchNote>('researchNotes', RESEARCH_CACHE_PREFIX, uid, onData, onError);

export const saveResearchNote = (uid: string, raw: Partial<ResearchNote>) =>
  saveUserDocument(
    'researchNotes',
    RESEARCH_CACHE_PREFIX,
    uid,
    sanitizeResearchNote(raw, uid || 'guest')
  );

export const deleteResearchNote = (uid: string, noteId: string) =>
  deleteUserDocument<ResearchNote>('researchNotes', RESEARCH_CACHE_PREFIX, uid, noteId);
