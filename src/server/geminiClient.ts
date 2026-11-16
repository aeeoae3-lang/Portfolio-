import { GoogleGenAI, Type } from '@google/genai';

export const GEMINI_MODEL = 'gemini-4-hydrogen';

let cachedClient: GoogleGenAI | null = null;
let cachedApiKey: string | null = null;

export function getGeminiApiKey(): string | null {
  const key = process.env.GEMINI_API_KEY?.trim() || '';
  return key.length > 0 ? key : null;
}

export function hasGeminiApiKey(): boolean {
  return getGeminiApiKey() !== null;
}

export function getGeminiClient(): GoogleGenAI {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new GeminiConfigurationError(
      'Agrovya AI is not configured on this server yet (missing GEMINI_API_KEY). Please configure the server environment key.'
    );
  }
  if (!cachedClient || cachedApiKey !== apiKey) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
    cachedApiKey = apiKey;
  }
  return cachedClient;
}

export class GeminiConfigurationError extends Error {
  readonly status = 503;
  constructor(message: string) {
    super(message);
    this.name = 'GeminiConfigurationError';
  }
}

export function formatGeminiError(err: unknown): { status: number; message: string } {
  if (err instanceof GeminiConfigurationError) {
    return { status: err.status, message: err.message };
  }

  const rawMsg =
    err instanceof Error
      ? err.message
      : typeof err === 'string'
        ? err
        : 'Unexpected AI service error.';
  const lower = rawMsg.toLowerCase();

  // Never echo raw API keys or sensitive credentials back to clients
  const hasKeyPattern = /AIza[0-9A-Za-z_-]{15,}/.test(rawMsg);
  const sanitized = rawMsg.replace(/AIza[0-9A-Za-z_-]{15,}/g, '[redacted-key]');

  if (
    hasKeyPattern ||
    lower.includes('api_key') ||
    lower.includes('api key') ||
    lower.includes('permission_denied') ||
    lower.includes('403') ||
    lower.includes('401')
  ) {
    return {
      status: 503,
      message: 'Agrovya AI server credentials are missing or unauthorized. Please verify the server GEMINI_API_KEY configuration.'
    };
  }
  if (lower.includes('429') || lower.includes('resource_exhausted') || lower.includes('quota') || lower.includes('rate limit')) {
    return {
      status: 429,
      message: 'Agrovya AI is currently handling high request volume. Please wait a moment and try again.'
    };
  }
  if (lower.includes('safety') || lower.includes('blocked')) {
    return {
      status: 400,
      message: 'This query or image could not be processed safely. Please rephrase with agricultural details or try another crop photo.'
    };
  }
  if (lower.includes('invalid') || lower.includes('400') || lower.includes('unsupported mime')) {
    return {
      status: 400,
      message: `Invalid AI request: ${sanitized}`
    };
  }
  if (lower.includes('timeout') || lower.includes('econnreset') || lower.includes('fetch failed') || lower.includes('network')) {
    return {
      status: 502,
      message: 'Unable to reach Gemini AI service due to a temporary network issue. Please try again.'
    };
  }

  return {
    status: 502,
    message: 'Agrovya AI could not complete this request right now. Please try again shortly.'
  };
}

export { Type };
