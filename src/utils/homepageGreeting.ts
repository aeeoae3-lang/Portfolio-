import type { AppLanguage } from './i18n.ts';

export interface HomepageGreetingContent {
  baseGreeting: string;
  userName: string;
  emoji: string;
  greetingLine: string;
  welcomeLine: string;
  taglineLine: string;
}

function sanitizeDisplayName(rawName?: string | null): string {
  if (!rawName) return '';
  const cleaned = rawName.trim().replace(/\s+/g, ' ');
  if (!cleaned) return '';
  const lower = cleaned.toLowerCase();
  if (lower === 'guest' || lower === 'grower & scholar' || lower === 'anonymous') {
    return '';
  }
  return cleaned.length > 36 ? cleaned.split(' ')[0] : cleaned;
}

/**
 * Generates the local-time-aware greeting required at the top of the AgroVya homepage:
 * - Good Morning 🌅 (< 12:00)
 * - Good Afternoon ☀️ (12:00–16:59)
 * - Good Evening 🌇 (17:00–23:59)
 * Personalizes automatically when a signed-in user's name is available.
 */
export function buildHomepageGreeting(
  hour: number,
  userName?: string | null,
  language: AppLanguage = 'en'
): HomepageGreetingContent {
  const safeHour = Number.isFinite(hour) ? ((Math.floor(hour) % 24) + 24) % 24 : 9;
  const cleanName = sanitizeDisplayName(userName);

  let baseGreeting: string;
  let emoji: string;

  if (safeHour < 12) {
    emoji = '🌅';
    baseGreeting = language === 'hi' || language === 'mr' ? 'सुप्रभात' : 'Good Morning';
  } else if (safeHour < 17) {
    emoji = '☀️';
    baseGreeting = language === 'hi' || language === 'mr' ? 'नमस्कार' : 'Good Afternoon';
  } else {
    emoji = '🌇';
    baseGreeting =
      language === 'hi' ? 'शुभ संध्या' : language === 'mr' ? 'शुभ संध्याकाळ' : 'Good Evening';
  }

  const greetingLine = cleanName ? `${baseGreeting}, ${cleanName} ${emoji}` : `${baseGreeting} ${emoji}`;

  const welcomeLine =
    language === 'hi'
      ? 'AgroVya में आपका स्वागत है'
      : language === 'mr'
        ? 'AgroVya मध्ये आपले स्वागत आहे'
        : 'Welcome to AgroVya';

  return {
    baseGreeting,
    userName: cleanName,
    emoji,
    greetingLine,
    welcomeLine,
    taglineLine: 'Grow Knowledge. Grow Agriculture.'
  };
}
