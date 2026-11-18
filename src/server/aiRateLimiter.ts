import type { AiLanguage, CropIntelligenceMode, UserRole } from '../types/index.ts';

export interface AiQuotaBucket {
  dayKey: string;
  dailyCount: number;
  windowTimestamps: number[];
}

export interface AiQuotaResult {
  allowed: boolean;
  status: number;
  error?: string;
  retryAfterSeconds?: number;
  remainingDaily: number;
  dailyLimit: number;
  windowRemaining: number;
  windowLimit: number;
}

export interface ValidatedChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export type ValidationResult<T> = { ok: true; data: T } | { ok: false; error: string };

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif'
]);

const MAX_IMAGE_BYTES = 6 * 1024 * 1024; // 6 MB decoded limit
const MAX_CHAT_TURNS = 20;
const MAX_MESSAGE_CHARS = 2000;
const WINDOW_MS = 60 * 1000; // 1 minute sliding burst window

export function getAiQuotaLimits(role: UserRole | 'guest'): { dailyLimit: number; windowLimit: number } {
  if (role === 'owner') {
    return { dailyLimit: 300, windowLimit: 25 };
  }
  if (role === 'farmer' || role === 'student' || role === 'researcher') {
    return { dailyLimit: 120, windowLimit: 15 };
  }
  return { dailyLimit: 35, windowLimit: 8 };
}

function getDayKey(nowMs: number): string {
  return new Date(nowMs).toISOString().slice(0, 10);
}

export function peekAiQuota(
  store: Map<string, AiQuotaBucket>,
  actorKey: string,
  role: UserRole | 'guest',
  nowMs: number = Date.now()
): Omit<AiQuotaResult, 'allowed' | 'status' | 'error' | 'retryAfterSeconds'> {
  const { dailyLimit, windowLimit } = getAiQuotaLimits(role);
  const dayKey = getDayKey(nowMs);
  const bucket = store.get(actorKey);

  if (!bucket || bucket.dayKey !== dayKey) {
    return {
      remainingDaily: dailyLimit,
      dailyLimit,
      windowRemaining: windowLimit,
      windowLimit
    };
  }

  const activeWindow = bucket.windowTimestamps.filter((ts) => nowMs - ts < WINDOW_MS);
  return {
    remainingDaily: Math.max(0, dailyLimit - bucket.dailyCount),
    dailyLimit,
    windowRemaining: Math.max(0, windowLimit - activeWindow.length),
    windowLimit
  };
}

export function checkAndConsumeAiQuota(
  store: Map<string, AiQuotaBucket>,
  actorKey: string,
  role: UserRole | 'guest',
  nowMs: number = Date.now()
): AiQuotaResult {
  const { dailyLimit, windowLimit } = getAiQuotaLimits(role);
  const dayKey = getDayKey(nowMs);
  let bucket = store.get(actorKey);

  if (!bucket || bucket.dayKey !== dayKey) {
    bucket = {
      dayKey,
      dailyCount: 0,
      windowTimestamps: []
    };
  }

  bucket.windowTimestamps = bucket.windowTimestamps.filter((ts) => nowMs - ts < WINDOW_MS);

  if (bucket.dailyCount >= dailyLimit) {
    store.set(actorKey, bucket);
    return {
      allowed: false,
      status: 429,
      error: `Daily Agrovya AI limit (${dailyLimit} requests) reached for this account. Please continue tomorrow or sign in for higher limits.`,
      remainingDaily: 0,
      dailyLimit,
      windowRemaining: 0,
      windowLimit
    };
  }

  if (bucket.windowTimestamps.length >= windowLimit) {
    const oldest = bucket.windowTimestamps[0] || nowMs;
    const retryAfterSeconds = Math.max(1, Math.ceil((WINDOW_MS - (nowMs - oldest)) / 1000));
    store.set(actorKey, bucket);
    return {
      allowed: false,
      status: 429,
      retryAfterSeconds,
      error: `Too many AI requests in a short time. Please wait ${retryAfterSeconds} seconds before trying again.`,
      remainingDaily: Math.max(0, dailyLimit - bucket.dailyCount),
      dailyLimit,
      windowRemaining: 0,
      windowLimit
    };
  }

  bucket.dailyCount += 1;
  bucket.windowTimestamps.push(nowMs);
  store.set(actorKey, bucket);

  return {
    allowed: true,
    status: 200,
    remainingDaily: Math.max(0, dailyLimit - bucket.dailyCount),
    dailyLimit,
    windowRemaining: Math.max(0, windowLimit - bucket.windowTimestamps.length),
    windowLimit
  };
}

export function normalizeAiLanguage(value: unknown): AiLanguage {
  if (value === 'hi' || value === 'mr' || value === 'en') {
    return value;
  }
  return 'en';
}

export function validateAiChatRequest(body: unknown): ValidationResult<{
  messages: ValidatedChatTurn[];
  language: AiLanguage;
}> {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Request payload must be a JSON object.' };
  }

  const raw = body as Record<string, unknown>;
  const language = normalizeAiLanguage(raw.language);

  if (!Array.isArray(raw.messages) || raw.messages.length === 0) {
    return { ok: false, error: 'Please enter a question to ask Agrovya AI Assistant.' };
  }

  const trimmedSlice = raw.messages.slice(-MAX_CHAT_TURNS);
  const validatedMessages: ValidatedChatTurn[] = [];

  for (const item of trimmedSlice) {
    if (!item || typeof item !== 'object') continue;
    const msg = item as Record<string, unknown>;
    const role = msg.role === 'assistant' ? 'assistant' : msg.role === 'user' ? 'user' : null;
    const content = typeof msg.content === 'string' ? msg.content.trim() : '';

    if (!role || !content) continue;
    if (content.length > MAX_MESSAGE_CHARS) {
      return {
        ok: false,
        error: `Each message must be ${MAX_MESSAGE_CHARS} characters or fewer.`
      };
    }
    validatedMessages.push({ role, content });
  }

  if (validatedMessages.length === 0) {
    return { ok: false, error: 'Please provide a valid agricultural question.' };
  }

  const lastMessage = validatedMessages[validatedMessages.length - 1];
  if (lastMessage.role !== 'user') {
    return { ok: false, error: 'The latest conversation turn must be a user question.' };
  }

  return {
    ok: true,
    data: {
      messages: validatedMessages,
      language
    }
  };
}

const VALID_INTELLIGENCE_MODES: ReadonlySet<CropIntelligenceMode> = new Set([
  'disease',
  'pest',
  'weed',
  'growth_stage',
  'crop_recommendation',
  'crop_health'
]);

export function validateCropDoctorRequest(body: unknown): ValidationResult<{
  mode: CropIntelligenceMode;
  mimeType: string;
  base64Data: string;
  sizeBytes: number;
  cropName: string;
  notes: string;
  language: AiLanguage;
}> {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Request payload must be a JSON object.' };
  }

  const raw = body as Record<string, unknown>;
  const language = normalizeAiLanguage(raw.language);
  const mode: CropIntelligenceMode = VALID_INTELLIGENCE_MODES.has(raw.mode as CropIntelligenceMode)
    ? (raw.mode as CropIntelligenceMode)
    : 'disease';
  const rawImage = typeof raw.imageData === 'string' ? raw.imageData.trim() : '';
  const explicitMime = typeof raw.mimeType === 'string' ? raw.mimeType.trim().toLowerCase() : '';
  const cropName = typeof raw.cropName === 'string' ? raw.cropName.trim().slice(0, 100) : '';
  const notes = typeof raw.notes === 'string' ? raw.notes.trim().slice(0, 800) : '';

  const textAdvisoryAllowed = mode === 'crop_recommendation' || mode === 'crop_health';

  if (!rawImage) {
    if (textAdvisoryAllowed && (cropName.length >= 2 || notes.length >= 6)) {
      return {
        ok: true,
        data: {
          mode,
          mimeType: '',
          base64Data: '',
          sizeBytes: 0,
          cropName,
          notes,
          language
        }
      };
    }
    return {
      ok: false,
      error: textAdvisoryAllowed
        ? 'Please upload a field photo or provide crop/soil/season notes for assessment.'
        : 'Please upload or capture a crop photograph first.'
    };
  }

  let mimeType = explicitMime || 'image/jpeg';
  let base64Data = rawImage;

  const dataUrlMatch = rawImage.match(/^data:([^;]+);base64,(.+)$/s);
  if (dataUrlMatch) {
    mimeType = dataUrlMatch[1].trim().toLowerCase();
    base64Data = dataUrlMatch[2].replace(/\s+/g, '');
  } else {
    base64Data = rawImage.replace(/\s+/g, '');
  }

  if (mimeType === 'image/jpg') {
    mimeType = 'image/jpeg';
  }

  if (!ALLOWED_IMAGE_MIME_TYPES.has(mimeType)) {
    return {
      ok: false,
      error: 'Unsupported image format. Please use a JPG, PNG, WebP, or GIF crop photo.'
    };
  }

  if (!/^[A-Za-z0-9+/=]+$/.test(base64Data) || base64Data.length < 64) {
    return {
      ok: false,
      error: 'The uploaded crop photo appears corrupted or empty. Please select another image.'
    };
  }

  const approxBytes = Math.floor((base64Data.length * 3) / 4);
  if (approxBytes > MAX_IMAGE_BYTES) {
    return {
      ok: false,
      error: 'Crop photo exceeds the 6 MB analysis limit. Please upload a smaller or compressed photo.'
    };
  }

  return {
    ok: true,
    data: {
      mode,
      mimeType,
      base64Data,
      sizeBytes: approxBytes,
      cropName,
      notes,
      language
    }
  };
}
