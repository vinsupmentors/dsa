export interface SupportedLanguage {
  code: string;       // BCP-47 lang tag
  label: string;
  nativeLabel: string;
  flag: string;
}

export const SUPPORTED_LANGUAGES: SupportedLanguage[] = [
  { code: 'en-US', label: 'English',    nativeLabel: 'English',    flag: '🇺🇸' },
  { code: 'en-GB', label: 'English UK', nativeLabel: 'English UK', flag: '🇬🇧' },
  { code: 'hi-IN', label: 'Hindi',      nativeLabel: 'हिन्दी',      flag: '🇮🇳' },
  { code: 'ta-IN', label: 'Tamil',      nativeLabel: 'தமிழ்',        flag: '🇮🇳' },
  { code: 'te-IN', label: 'Telugu',     nativeLabel: 'తెలుగు',       flag: '🇮🇳' },
  { code: 'mr-IN', label: 'Marathi',    nativeLabel: 'मराठी',        flag: '🇮🇳' },
  { code: 'ur-PK', label: 'Urdu',       nativeLabel: 'اردو',         flag: '🇵🇰' },
  { code: 'es-ES', label: 'Spanish',    nativeLabel: 'Español',     flag: '🇪🇸' },
  { code: 'fr-FR', label: 'French',     nativeLabel: 'Français',    flag: '🇫🇷' },
  { code: 'de-DE', label: 'German',     nativeLabel: 'Deutsch',     flag: '🇩🇪' },
  { code: 'ar-SA', label: 'Arabic',     nativeLabel: 'العربية',      flag: '🇸🇦' },
  { code: 'zh-CN', label: 'Chinese',    nativeLabel: '中文',          flag: '🇨🇳' },
  { code: 'ja-JP', label: 'Japanese',   nativeLabel: '日本語',        flag: '🇯🇵' },
  { code: 'ko-KR', label: 'Korean',     nativeLabel: '한국어',        flag: '🇰🇷' },
  { code: 'pt-BR', label: 'Portuguese', nativeLabel: 'Português',   flag: '🇧🇷' },
  { code: 'ru-RU', label: 'Russian',    nativeLabel: 'Русский',      flag: '🇷🇺' },
];

export function getLangByCode(code: string): SupportedLanguage {
  return SUPPORTED_LANGUAGES.find((l) => l.code === code) ?? SUPPORTED_LANGUAGES[0];
}
