import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import Backend from 'i18next-http-backend';
import { initReactI18next } from 'react-i18next';

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    interpolation: {
      escapeValue: false,
      skipOnVariables: false,
    },
    fallbackLng: 'id',
    load: 'languageOnly',
    debug: process.env.NODE_ENV === 'development',
    detection: {
      caches: ['cookie', 'localStorage'],
      order: ['cookie', 'localStorage'],
      lookupCookie: 'language',
      lookupLocalStorage: 'lang',
    },
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },
  });

export default i18n;
