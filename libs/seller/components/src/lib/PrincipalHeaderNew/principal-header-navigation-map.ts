import { PRINCIPAL_COMMERCE_APP_ROUTES } from '@zonofi/shared';

export const principalHeaderNavigationMap = [
  {
    text: 'Customers',
    customerPath: PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
    disabled: false,
  },
  {
    text: 'Ledgers',
    customerPath: PRINCIPAL_COMMERCE_APP_ROUTES.LEDGERS_LIST,
    disabled: false,
  },
  {
    text: 'Products',
    customerPath: PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
    disabled: false,
  },
  {
    text: 'Schemes',
    customerPath: PRINCIPAL_COMMERCE_APP_ROUTES.SCHEMES_LIST,
    disabled: false,
  },
  {
    text: 'Orders',
    customerPath: PRINCIPAL_COMMERCE_APP_ROUTES.ORDERS_LIST,
    disabled: false,
  },
  {
    text: 'Returns',
    customerPath: PRINCIPAL_COMMERCE_APP_ROUTES.RETURNS_LIST,
    disabled: false,
  },
  {
    text: 'Invoices',
    disabled: true,
  },
];
