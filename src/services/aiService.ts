import type {
  AiCropDoctorReport,
  AiGroundedContextRefs,
  AiLanguage,
  AiServiceStatus,
  CropIntelligenceMode
} from '../types';
import { getFirebaseIdToken } from './auth';

export interface AiChatResponse {
  reply: string;
  groundedRefs: AiGroundedContextRefs;
  usedDatabase: boolean;
  quota?: AiServiceStatus['quota'];
}

export interface AiCropDoctorResponse {
  report: AiCropDoctorReport;
  groundedRefs: AiGroundedContextRefs;
  quota?: AiServiceStatus['quota'];
}

async function buildAiHeaders(forceRefresh: boolean = false): Promise<Record<string, string>> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json'
  };
  try {
    const idToken = await getFirebaseIdToken(forceRefresh);
    if (idToken) {
      headers.Authorization = `Bearer ${idToken}`;
    }
  } catch {
    // Unauthenticated callers receive HTTP 401 from protected AI routes
  }
  return headers;
}

async function parseAiResponse<T>(res: Response): Promise<T> {
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((body as { error?: string })?.error || `AI request failed (${res.status})`);
  }
  return body as T;
}

export async function fetchAiServiceStatus(): Promise<AiServiceStatus | null> {
  try {
    const headers = await buildAiHeaders();
    const res = await fetch('/api/ai/status', { headers });
    if (!res.ok) return null;
    return (await res.json()) as AiServiceStatus;
  } catch {
    return null;
  }
}

export async function sendAgrovyaAiChat(params: {
  messages: Array<{ role: 'user' | 'assistant'; content: string }>;
  language: AiLanguage;
  signal?: AbortSignal;
}): Promise<AiChatResponse> {
  const headers = await buildAiHeaders();
  const res = await fetch('/api/ai/chat', {
    method: 'POST',
    headers,
    signal: params.signal,
    body: JSON.stringify({
      messages: params.messages,
      language: params.language
    })
  });
  return parseAiResponse<AiChatResponse>(res);
}

export async function analyzeCropPhotoWithDoctor(params: {
  mode?: CropIntelligenceMode;
  imageData?: string;
  mimeType?: string;
  cropName?: string;
  notes?: string;
  language: AiLanguage;
  signal?: AbortSignal;
}): Promise<AiCropDoctorResponse> {
  const headers = await buildAiHeaders();
  const res = await fetch('/api/ai/crop-doctor', {
    method: 'POST',
    headers,
    signal: params.signal,
    body: JSON.stringify({
      mode: params.mode || 'disease',
      imageData: params.imageData || '',
      mimeType: params.mimeType || '',
      cropName: params.cropName || '',
      notes: params.notes || '',
      language: params.language
    })
  });
  return parseAiResponse<AiCropDoctorResponse>(res);
}
