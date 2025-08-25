import { Resource } from 'i18next';

import enCustomer from './locales/en/customer.json';
import enProduct from './locales/en/product.json';
import enChats from './locales/en/chats.json';
import enErrors from './locales/en/errors.json';

import hiChats from './locales/hi/chats.json';
import hiErrors from './locales/hi/errors.json';

export const i18nResources: Resource = {
  en: {
    customer: enCustomer,
    product: enProduct,
    chats: enChats,
    errors: enErrors,
  },
  hi: {
    chats: hiChats,
    errors: hiErrors,
  },
};

export const i18nNamespaces = [
  'customer',
  'product',
  'chats',
  'errors',
] as const;
export type I18nNamespace = (typeof i18nNamespaces)[number];
