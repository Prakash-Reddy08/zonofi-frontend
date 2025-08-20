import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
  useCallback,
} from 'react';
import { Strings } from '../../locales';
import { AsyncStorageKeys, LanguageCode } from '../../types';
import {
  forceAppReload,
  getDataFromAsyncStorage,
  storeDataInAsyncStorage,
} from '../../helpers';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { i18nNamespaces, i18nResources } from '@zonofi/i18n';

type LanguageContextType = {
  language: LanguageCode;
  switchLanguage: (lang: LanguageCode) => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({
  children,
}) => {
  const [language, setLanguage] = useState<LanguageCode>(
    Strings.getLanguage() as LanguageCode,
  );

  useEffect(() => {
    const loadLanguage = async () => {
      const savedLanguage =
        ((await getDataFromAsyncStorage(
          AsyncStorageKeys.APPLANGUAGE,
        )) as LanguageCode) || LanguageCode.ENGLISH;
      setLanguage(savedLanguage);
      Strings.setLanguage(savedLanguage);
      if (!i18n.isInitialized) {
        await i18n.use(initReactI18next).init({
          resources: i18nResources,
          lng: savedLanguage,
          fallbackLng: 'en',
          ns: i18nNamespaces,
          defaultNS: undefined,
          interpolation: {
            escapeValue: false,
          },
          react: {
            useSuspense: false,
          },
        });
      } else {
        await i18n.changeLanguage(savedLanguage);
      }
    };
    loadLanguage();
  }, []);

  const switchLanguage = useCallback(async (lang: LanguageCode) => {
    await i18n.changeLanguage(lang);
    Strings.setLanguage(lang);
    setLanguage(lang);
    await storeDataInAsyncStorage(lang, AsyncStorageKeys.APPLANGUAGE);
    forceAppReload(); // Force reload on language switch
  }, []);

  return (
    <LanguageContext.Provider value={{ language, switchLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
