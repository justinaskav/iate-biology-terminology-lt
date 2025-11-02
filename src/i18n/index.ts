import { createI18n } from 'vue-i18n';
import en from './locales/en.json';
import lt from './locales/lt.json';

// Get saved locale or default to Lithuanian
const savedLocale = localStorage.getItem('app-locale') || 'lt';

export const i18n = createI18n({
  legacy: false, // Use Composition API mode
  locale: savedLocale,
  fallbackLocale: 'en',
  messages: {
    en,
    lt,
  },
  globalInjection: true,
});

// Helper to switch locale
export function setLocale(locale: 'en' | 'lt') {
  i18n.global.locale.value = locale;
  localStorage.setItem('app-locale', locale);
}

export default i18n;
