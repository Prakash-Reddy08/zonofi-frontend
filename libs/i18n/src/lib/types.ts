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

export interface CountryObject {
  name: string;
  code: string;
  flag: string;
  dial_code: string;
  currency_code: string;
  time_zones: string[];
}
