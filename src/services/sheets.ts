import { Crop, Pest, Disease, FarmingTip } from '../types';
import { getFirebaseIdToken } from './auth';

// Wipe any legacy leaked spreadsheet ID from client localStorage on module load
try {
  localStorage.removeItem('agri_google_sheet_id');
} catch {
  // ignore
}

export interface ServerSheetsStatus {
  connected: boolean;
  spreadsheetId: string | null;
  spreadsheetUrl: string | null;
  lastSyncedAt: string | null;
  hasServerServiceAccount: boolean;
}

async function buildOwnerHeaders(googleAccessToken?: string | null): Promise<Record<string, string>> {
  const idToken = await getFirebaseIdToken();
  if (!idToken) {
    throw new Error('Owner authentication required.');
  }
  const headers: Record<string, string> = {
    Authorization: `Bearer ${idToken}`,
    'Content-Type': 'application/json'
  };
  if (googleAccessToken && googleAccessToken.trim()) {
    headers['x-google-access-token'] = googleAccessToken.trim();
  }
  return headers;
}

async function handleApiResponse<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as any)?.error || `Request failed (${res.status})`);
  }
  return data as T;
}

export async function getServerSheetsStatus(): Promise<ServerSheetsStatus> {
  const headers = await buildOwnerHeaders();
  const res = await fetch('/api/sheets/status', { headers });
  return handleApiResponse<ServerSheetsStatus>(res);
}

/**
 * Owner-only: Creates a private Google Spreadsheet through the secure backend proxy.
 */
export async function createAgroVyaSpreadsheet(
  accessToken: string | null
): Promise<{ spreadsheetId: string; spreadsheetUrl: string }> {
  const headers = await buildOwnerHeaders(accessToken);
  const res = await fetch('/api/sheets/create', {
    method: 'POST',
    headers,
    body: JSON.stringify({})
  });
  return handleApiResponse<{ spreadsheetId: string; spreadsheetUrl: string }>(res);
}

/**
 * Owner-only: Connects an existing private Google Sheet and loads data via backend proxy.
 */
export async function connectAgroVyaSpreadsheet(
  accessToken: string | null,
  spreadsheetIdOrUrl: string
): Promise<{
  spreadsheetId: string;
  spreadsheetUrl: string;
  data: { crops: Crop[]; pests: Pest[]; diseases: Disease[]; tips: FarmingTip[] };
}> {
  const headers = await buildOwnerHeaders(accessToken);
  const res = await fetch('/api/sheets/connect', {
    method: 'POST',
    headers,
    body: JSON.stringify({ spreadsheetId: spreadsheetIdOrUrl })
  });
  return handleApiResponse(res);
}

/**
 * Owner-only: Fetches latest records from private Google Sheet via backend proxy.
 */
export async function fetchAllSheetData(
  accessToken: string | null,
  spreadsheetId?: string
): Promise<{
  crops: Crop[];
  pests: Pest[];
  diseases: Disease[];
  tips: FarmingTip[];
}> {
  const headers = await buildOwnerHeaders(accessToken);
  const res = await fetch('/api/sheets/pull', {
    method: 'POST',
    headers,
    body: JSON.stringify(spreadsheetId ? { spreadsheetId } : {})
  });
  const payload = await handleApiResponse<{
    data: { crops: Crop[]; pests: Pest[]; diseases: Disease[]; tips: FarmingTip[] };
  }>(res);
  return payload.data;
}

/**
 * Owner-only: Pushes server catalog edits to private Google Sheet via backend proxy.
 */
export async function pushFullDataToSheet(
  accessToken: string | null,
  spreadsheetId?: string
): Promise<void> {
  const headers = await buildOwnerHeaders(accessToken);
  const res = await fetch('/api/sheets/push', {
    method: 'POST',
    headers,
    body: JSON.stringify(spreadsheetId ? { spreadsheetId } : {})
  });
  await handleApiResponse(res);
}
