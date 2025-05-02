import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
  useCallback,
} from 'react';
import { Strings } from '../../locales';
import { Strings as CommonStrings } from '@zonofi/common';
import { AsyncStorageKeys, LanguageCode } from '../../types';
import {
  forceAppReload,
  getDataFromAsyncStorage,
  storeDataInAsyncStorage,
} from '../../helpers';

type LanguageContextType = {
  language: LanguageCode;
  switchLanguage: (lang: LanguageCode) => void;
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
  const [language, setLanguage] = useState<LanguageCode>(
    Strings.getLanguage() as LanguageCode
  );

  useEffect(() => {
    const loadLanguage = async () => {
      const savedLanguage = (await getDataFromAsyncStorage(
        AsyncStorageKeys.APPLANGUAGE
      )) as LanguageCode;
      if (savedLanguage) {
        Strings.setLanguage(savedLanguage);
        CommonStrings.setLanguage(savedLanguage);
        setLanguage(savedLanguage);
      }
    };
    loadLanguage();
  }, []);

  const switchLanguage = useCallback(async (lang: LanguageCode) => {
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
