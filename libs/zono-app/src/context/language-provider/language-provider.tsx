import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
  useCallback,
} from 'react';
import { Strings } from '../../locales';
import { AsyncStorageKeys } from '../../types';
import {
  forceAppReload,
  getDataFromAsyncStorage,
  storeDataInAsyncStorage,
} from '../../helpers';
import { SupportedLanguage, i18nService } from '@zonofi/i18n';

type LanguageContextType = {
  language: SupportedLanguage;
  switchLanguage: (lang: SupportedLanguage) => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({
  children,
}) => {
  const [language, setLanguage] = useState<SupportedLanguage>(
    Strings.getLanguage() as SupportedLanguage
  );

  useEffect(() => {
    const loadLanguage = async () => {
      const savedLanguage =
        ((await getDataFromAsyncStorage(
          AsyncStorageKeys.APPLANGUAGE
        )) as SupportedLanguage) || SupportedLanguage.ENGLISH;
      setLanguage(savedLanguage);
      Strings.setLanguage(savedLanguage);
      if (!i18nService.isInitialized) {
        await i18nService.initialize({
          language: savedLanguage,
        });
      } else {
        await i18nService.setLanguage(savedLanguage);
      }
    };
    loadLanguage();
  }, []);

  const switchLanguage = useCallback(async (lang: SupportedLanguage) => {
    await i18nService.setLanguage(lang);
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
