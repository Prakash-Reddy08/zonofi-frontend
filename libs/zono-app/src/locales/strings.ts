import {
  i18nService,
  SupportedLanguage,
  MobileAppTranslationKeys,
} from '@zonofi/i18n';

const Strings = new Proxy(
  {},
  {
    get: (_target, key: string) => {
      if (key === 'getLanguage') {
        return (): SupportedLanguage => i18nService.getLanguage();
      }

      if (key === 'setLanguage') {
        return async (language: SupportedLanguage): Promise<void> => {
          await i18nService.setLanguage(language);
        };
      }

      return i18nService.t(`mobileApp:${key}`);
    },
  }
) as Record<MobileAppTranslationKeys, string> & {
  getLanguage: () => SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => Promise<void>;
};

export default Strings;
