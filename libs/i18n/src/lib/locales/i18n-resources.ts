import { Resource } from 'i18next';

import enCustomer from './en/customer.json';
import enProduct from './en/product.json';
import enChats from './en/chats.json';
import enErrors from './en/errors.json';

import hiChats from './hi/chats.json';
import hiErrors from './hi/errors.json';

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
