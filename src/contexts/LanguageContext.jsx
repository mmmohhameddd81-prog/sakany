import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from '../data/translations';
import { readJSON, writeJSON, STORAGE_KEYS } from '../utils/localStorage';

const LanguageContext = createContext(null);

function getInitialLanguage() {
  const stored = readJSON(STORAGE_KEYS.language, null);
  return stored === 'ar' || stored === 'en' ? stored : 'en';
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    writeJSON(STORAGE_KEYS.language, language);
  }, [language]);

  const t = useCallback(
    (key, variables) => {
      let text = translations[language]?.[key] ?? translations.en[key] ?? key;
      if (variables) {
        Object.entries(variables).forEach(([name, value]) => {
          text = String(text).replaceAll(`{${name}}`, String(value));
        });
      }
      return text;
    },
    [language],
  );

  const value = useMemo(
    () => ({
      language,
      dir: language === 'ar' ? 'rtl' : 'ltr',
      isArabic: language === 'ar',
      setLanguage: setLanguageState,
      toggleLanguage: () => setLanguageState((current) => (current === 'en' ? 'ar' : 'en')),
      t,
    }),
    [language, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
