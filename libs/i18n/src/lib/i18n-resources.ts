import { Resource } from 'i18next';

import enCustomer from './locales/en/customer.json';
import enProduct from './locales/en/product.json';

export const i18nResources: Resource = {
  en: {
    customer: enCustomer,
    product: enProduct,
  },
};

export const i18nNamespaces = ['customer', 'product'] as const;
export type I18nNamespace = typeof i18nNamespaces[number];
