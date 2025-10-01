/**
 * Singleton I18n Service for managing internationalization across all apps
 */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { I18nConfig, SupportedCurrency, SupportedLanguage } from './types';
import { i18nNamespaces, i18nResources } from './locales/i18n-resources';
import { formatCurrency, getCurrencySymbol } from './formatters/currency';
import {
  createScopedTranslator,
  exists,
  translate,
} from './formatters/language';

class I18nService {
  private static instance: I18nService;
  private _locale: string = 'en-US';
  private _language: SupportedLanguage = SupportedLanguage.ENGLISH;
  private _currency: SupportedCurrency = 'INR';
  private _timezone: string = Intl.DateTimeFormat().resolvedOptions().timeZone;
  private _initialized = false;
  private _changeListeners: Set<() => void> = new Set();

  private constructor() {}

  /**
   * Get singleton instance
   */
  static getInstance(): I18nService {
    if (!I18nService.instance) {
      I18nService.instance = new I18nService();
    }
    return I18nService.instance;
  }

  /**
   * Initialize the i18n service with resources
   * @param config - Initial configuration
   */
  async initialize(config: Partial<I18nConfig>): Promise<void> {
    if (this._initialized) {
      console.warn('I18nService already initialized');
      return;
    }

    await i18n.use(initReactI18next).init({
      resources: i18nResources,
      lng: config?.language || this._language,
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

    if (config?.currency) {
      this._currency = config.currency;
    }
    if (config?.timezone) {
      this._timezone = config.timezone;
    }
    if (config?.language) {
      this._language = config.language;
    }
    if (config?.locale) {
      this._locale = config.locale;
    }

    this._initialized = true;
  }

  /**
   * Check if service is initialized
   */
  isInitialized(): boolean {
    return this._initialized;
  }

  // ==================== Configuration Methods ====================

  /**
   * Get all current settings
   */
  getConfig(): Required<I18nConfig> {
    return {
      language: this._language,
      currency: this._currency,
      timezone: this._timezone,
      locale: this._locale,
    };
  }

  /**
   * Update multiple settings at once
   */
  async updateConfig(config: Partial<I18nConfig>): Promise<void> {
    if (config.language && config.language !== this._language) {
      await this.setLanguage(config.language);
    }
    if (config.currency && config.currency !== this._currency) {
      this.setCurrency(config.currency);
    }
    if (config.timezone && config.timezone !== this._timezone) {
      this._timezone = config.timezone;
    }
    if (config.locale && config.locale !== this._locale) {
      this._locale = config.locale;
    }
  }

  // ==================== Event Listeners ====================

  /**
   * Subscribe to configuration changes
   */
  onChange(callback: () => void): () => void {
    this._changeListeners.add(callback);

    // Return unsubscribe function
    return () => {
      this._changeListeners.delete(callback);
    };
  }

  private _notifyListeners(): void {
    this._changeListeners.forEach((callback) => callback());
  }

  // ==================== Language Methods ====================

  /**
   * Get current language
   */
  getLanguage(): SupportedLanguage {
    return this._language;
  }

  /**
   * Set current language
   */
  async setLanguage(language: SupportedLanguage): Promise<void> {
    this._language = language;
    await i18n.changeLanguage(language);
    this._notifyListeners();
  }

  /**
   * Translate a key
   * @param key - Translation key (e.g., 'chats:welcomeMessage')
   * @param options - Interpolation options
   */
  t(key: string | string[], options?: Record<string, any> | string): string {
    return translate(key, options);
  }

  /**
   * Check if translation key exists
   */
  exists(key: string | string[]): boolean {
    return exists(key);
  }

  /**
   * Create a scoped translation function for a specific namespace
   * @param namespace - The namespace to scope translations to
   * @returns A translation function scoped to the namespace
   *
   * @example
   * const tProduct = i18nService.createScopedTranslator('product');
   * tProduct('title'); // Translates 'product:title'
   * tProduct(['details', 'price']); // Translates 'product:details.price'
   */
  createScopedTranslator(
    namespace: string
  ): (key: string | string[], defaultValue?: string) => string {
    return createScopedTranslator(namespace);
  }

  // ==================== Currency Methods ====================

  /**
   * Get current currency
   */
  getCurrency(): SupportedCurrency {
    return this._currency;
  }

  /**
   * Set current currency
   */
  setCurrency(currency: SupportedCurrency): void {
    this._currency = currency;
    this._notifyListeners();
  }

  /**
   * Format number as currency
   * @param amount - Numeric amount
   * @param options - Formatting options
   */
  formatCurrency(amount: number): string {
    return formatCurrency(amount, this._currency, this._locale);
  }

  /**
   * Get currency symbol
   */
  getCurrencySymbol(): string {
    const formatted = getCurrencySymbol(this._currency, this._locale);
    return formatted.replace(/\d/g, '').replace(/\s/g, '').trim();
  }
}

export const i18nService = I18nService.getInstance();
export default i18nService;
