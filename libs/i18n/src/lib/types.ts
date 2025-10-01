export enum SupportedLanguage {
  ENGLISH = 'en',
  HINDI = 'hi',
}

export type SupportedCurrency = 'INR' | 'USD' | 'IDR' | 'KWD';

export interface I18nConfig {
  language: SupportedLanguage;
  currency: SupportedCurrency;
  timezone: string;
}
