import crypto from 'node:crypto';
import type { Crop, Disease, FarmingTip, Pest } from '../types/index.ts';
import {
  cropsToRows,
  diseasesToRows,
  pestsToRows,
  rowsToCrops,
  rowsToDiseases,
  rowsToPests,
  rowsToTips,
  tipsToRows
} from '../utils/sheetMapper.ts';

const GOOGLE_TOKEN_URI = 'https://oauth2.googleapis.com/token';
const SHEETS_SCOPE = [
  'https://www.googleapis.com/auth/spreadsheets',
  'https://www.googleapis.com/auth/drive.file'
].join(' ');

interface CachedServiceAccountToken {
  accessToken: string;
  expiresAtMs: number;
}

let serviceAccountTokenCache: CachedServiceAccountToken | null = null;

function toBase64Url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

export function hasConfiguredServerServiceAccount(): boolean {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const key = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.trim();
  return Boolean(email && key && key.includes('PRIVATE KEY'));
}

async function getServiceAccountAccessToken(): Promise<string> {
  const now = Date.now();
  if (serviceAccountTokenCache && serviceAccountTokenCache.expiresAtMs > now + 60_000) {
    return serviceAccountTokenCache.accessToken;
  }

  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const rawPrivateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.trim();
  if (!clientEmail || !rawPrivateKey) {
    throw new Error('Server Google Service Account is not configured.');
  }

  const privateKey = rawPrivateKey.replace(/\\n/g, '\n');
  const iat = Math.floor(now / 1000);
  const exp = iat + 3600;

  const header = toBase64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claimSet = toBase64Url(
    JSON.stringify({
      iss: clientEmail,
      scope: SHEETS_SCOPE,
      aud: GOOGLE_TOKEN_URI,
      exp,
      iat
    })
  );

  const signingInput = `${header}.${claimSet}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(signingInput);
  signer.end();
  const signature = toBase64Url(signer.sign(privateKey));
  const assertion = `${signingInput}.${signature}`;

  const tokenRes = await fetch(GOOGLE_TOKEN_URI, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion
    })
  });

  if (!tokenRes.ok) {
    const errText = await tokenRes.text();
    throw new Error(`Google Service Account authentication failed (${tokenRes.status}): ${errText}`);
  }

  const tokenData = (await tokenRes.json()) as { access_token: string; expires_in?: number };
  const expiresInSec = Number(tokenData.expires_in || 3600);
  serviceAccountTokenCache = {
    accessToken: tokenData.access_token,
    expiresAtMs: now + expiresInSec * 1000
  };
  return tokenData.access_token;
}

/**
 * Resolves a Google Sheets API access token strictly on the server:
 * 1) Uses server-side Google Service Account credentials if configured in backend environment variables.
 * 2) Otherwise uses the verified Owner's short-lived OAuth token passed via request header.
 */
export async function resolveSheetsAccessToken(ownerOAuthToken?: string | null): Promise<string> {
  if (hasConfiguredServerServiceAccount()) {
    return getServiceAccountAccessToken();
  }
  const trimmed = ownerOAuthToken?.trim();
  if (trimmed) {
    return trimmed;
  }
  throw new Error(
    'Google Sheets authorization missing. Connect with your verified Owner Google account or configure server service-account credentials.'
  );
}

export async function createPrivateSpreadsheetOnGoogle(
  accessToken: string,
  initialData: { crops: Crop[]; pests: Pest[]; diseases: Disease[]; tips: FarmingTip[] }
): Promise<{ spreadsheetId: string; spreadsheetUrl: string }> {
  const createPayload = {
    properties: {
      title: `AgroVya Agriculture Database (${new Date().toLocaleDateString()})`
    },
    sheets: [
      { properties: { title: 'Crops', gridProperties: { frozenRowCount: 1 } } },
      { properties: { title: 'Pests', gridProperties: { frozenRowCount: 1 } } },
      { properties: { title: 'Diseases', gridProperties: { frozenRowCount: 1 } } },
      { properties: { title: 'FarmingTips', gridProperties: { frozenRowCount: 1 } } }
    ]
  };

  const createRes = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(createPayload)
  });

  if (!createRes.ok) {
    const errorText = await createRes.text();
    throw new Error(`Google Sheets API create error (${createRes.status}): ${errorText}`);
  }

  const createdData = (await createRes.json()) as { spreadsheetId: string; spreadsheetUrl?: string };
  const spreadsheetId = createdData.spreadsheetId;
  const spreadsheetUrl =
    createdData.spreadsheetUrl || `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`;

  const batchUpdateValuesPayload = {
    valueInputOption: 'USER_ENTERED',
    data: [
      { range: 'Crops!A1', values: cropsToRows(initialData.crops) },
      { range: 'Pests!A1', values: pestsToRows(initialData.pests) },
      { range: 'Diseases!A1', values: diseasesToRows(initialData.diseases) },
      { range: 'FarmingTips!A1', values: tipsToRows(initialData.tips) }
    ]
  };

  await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values:batchUpdate`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(batchUpdateValuesPayload)
  });

  return { spreadsheetId, spreadsheetUrl };
}

export async function fetchPrivateSheetDataFromGoogle(
  accessToken: string,
  spreadsheetId: string
): Promise<{ crops: Crop[]; pests: Pest[]; diseases: Disease[]; tips: FarmingTip[] }> {
  const ranges = ['Crops!A1:AC1000', 'Pests!A1:J1000', 'Diseases!A1:J1000', 'FarmingTips!A1:I1000'];
  const queryParams = ranges.map(r => `ranges=${encodeURIComponent(r)}`).join('&');

  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values:batchGet?${queryParams}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` }
    }
  );

  if (!res.ok) {
    const errorBody = await res.text();
    throw new Error(`Failed to fetch Google Sheet (${res.status}): ${errorBody}`);
  }

  const result = (await res.json()) as { valueRanges?: Array<{ values?: (string | number)[][] }> };
  const valueRanges = result.valueRanges || [];

  return {
    crops: rowsToCrops(valueRanges[0]?.values || []),
    pests: rowsToPests(valueRanges[1]?.values || []),
    diseases: rowsToDiseases(valueRanges[2]?.values || []),
    tips: rowsToTips(valueRanges[3]?.values || [])
  };
}

export async function pushCatalogToPrivateGoogleSheet(
  accessToken: string,
  spreadsheetId: string,
  data: { crops: Crop[]; pests: Pest[]; diseases: Disease[]; tips: FarmingTip[] }
): Promise<void> {
  await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values:batchClear`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        ranges: ['Crops!A1:AC2000', 'Pests!A1:Z2000', 'Diseases!A1:Z2000', 'FarmingTips!A1:Z2000']
      })
    }
  );

  const batchUpdateValuesPayload = {
    valueInputOption: 'USER_ENTERED',
    data: [
      { range: 'Crops!A1', values: cropsToRows(data.crops) },
      { range: 'Pests!A1', values: pestsToRows(data.pests) },
      { range: 'Diseases!A1', values: diseasesToRows(data.diseases) },
      { range: 'FarmingTips!A1', values: tipsToRows(data.tips) }
    ]
  };

  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values:batchUpdate`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(batchUpdateValuesPayload)
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to update Google Sheet (${res.status}): ${errText}`);
  }
}
