import type { AiChatMessage, AiChatSession, AiLanguage } from '../types/index.ts';

export const AI_CHAT_STORAGE_KEY = 'agrovya_ai_chat_sessions_v1';
const MAX_STORED_SESSIONS = 25;

export function deriveSessionTitle(firstPrompt: string, fallback = 'New Agricultural Chat'): string {
  const cleaned = (firstPrompt || '').replace(/\s+/g, ' ').trim();
  if (!cleaned) return fallback;
  return cleaned.length > 52 ? `${cleaned.slice(0, 49).trim()}...` : cleaned;
}

export function createEmptyChatSession(language: AiLanguage = 'en'): AiChatSession {
  const now = new Date().toISOString();
  return {
    id: `chat-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: 'New Agricultural Chat',
    language,
    messages: [],
    createdAt: now,
    updatedAt: now
  };
}

export function appendMessagesToSession(
  session: AiChatSession,
  newMessages: AiChatMessage[],
  nextLanguage?: AiLanguage
): AiChatSession {
  const combined = [...session.messages, ...newMessages];
  const firstUser = combined.find((m) => m.role === 'user');
  const title =
    session.messages.length === 0 && firstUser
      ? deriveSessionTitle(firstUser.content, session.title)
      : session.title === 'New Agricultural Chat' && firstUser
        ? deriveSessionTitle(firstUser.content, session.title)
        : session.title;

  return {
    ...session,
    title,
    language: nextLanguage ?? session.language,
    messages: combined,
    updatedAt: new Date().toISOString()
  };
}

export function upsertChatSession(
  sessions: AiChatSession[],
  updated: AiChatSession
): AiChatSession[] {
  const without = sessions.filter((s) => s.id !== updated.id);
  const next = [updated, ...without].sort((a, b) =>
    (b.updatedAt || '').localeCompare(a.updatedAt || '')
  );
  return next.slice(0, MAX_STORED_SESSIONS);
}

export function removeChatSession(sessions: AiChatSession[], sessionId: string): AiChatSession[] {
  return sessions.filter((s) => s.id !== sessionId);
}

export function loadSavedChatSessions(): AiChatSession[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = window.localStorage.getItem(AI_CHAT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (s): s is AiChatSession =>
          Boolean(s && typeof s.id === 'string' && Array.isArray(s.messages))
      )
      .slice(0, MAX_STORED_SESSIONS);
  } catch {
    return [];
  }
}

export function persistChatSessions(sessions: AiChatSession[]): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(
      AI_CHAT_STORAGE_KEY,
      JSON.stringify(sessions.slice(0, MAX_STORED_SESSIONS))
    );
  } catch {
    // Ignore quota errors cleanly
  }
}
