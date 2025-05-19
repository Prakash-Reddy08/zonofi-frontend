import { Resource } from 'i18next';

import enCustomer from './locales/en/customer.json';

export const i18nResources: Resource = {
  en: {
    customer: enCustomer,
  },
};

export const i18nNamespaces = ['customer'] as const;
export type I18nNamespace = typeof i18nNamespaces[number];
