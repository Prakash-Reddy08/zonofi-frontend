import i18next from 'i18next';
import en from './locales/en.json';

export const i18n = i18next.createInstance();

i18n.init({
  lng: 'en', // default language
  fallbackLng: 'en',
  resources: {
    en: { translation: en },
  },
  interpolation: {
    escapeValue: false, // React already does escaping
  },
});
