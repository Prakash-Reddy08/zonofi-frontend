export enum SupportedLanguage {
  ENGLISH = 'en',
  HINDI = 'hi',
}

export type SupportedCurrency = 'USD' | 'INR';

export interface I18nConfig {
  language: SupportedLanguage;
  currency: SupportedCurrency;
  timezone: string;
  locale: string;
}
