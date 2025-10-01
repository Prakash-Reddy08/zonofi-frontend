export enum SupportedLanguage {
  ENGLISH = 'en',
  HINDI = 'hi',
}

export type SupportedCurrency = 'INR' | 'USD' | 'IDR' | 'KWD';

export interface I18nConfig {
  language: SupportedLanguage;
  currency: SupportedCurrency;
}

export const CurrencyLocale: Record<SupportedCurrency, string> = {
  INR: 'en-IN',
  USD: 'en-US',
  IDR: 'id-ID',
  KWD: 'en-KW',
};
