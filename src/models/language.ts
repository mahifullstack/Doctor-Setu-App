import translationsJson from '@/i18n/translations.json';

export type Language = 'en' | 'hi' | 'gu';

export type Translations = typeof translationsJson.en;

export const translations: Record<Language, Translations> = translationsJson;
