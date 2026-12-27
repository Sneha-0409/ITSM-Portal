
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enTranslation from './locales/en/translation.json';
import hiTranslation from './locales/hi/translation.json';

i18n
    .use(initReactI18next)
    .init({
        resources: {
            en: {
                translation: enTranslation
            },
            hi: {
                translation: hiTranslation
            }
        },
        lng: localStorage.getItem('portalLanguage') || 'en',
        fallbackLng: 'en',
        supportedLngs: ['en', 'hi'],
        interpolation: {
            escapeValue: false
        }
    });

i18n.on('languageChanged', (language) => {
    localStorage.setItem('portalLanguage', language);
});

export default i18n;
