import { PRINCIPAL_COMMERCE_APP_ROUTES } from '@zonofi/shared';

export const principalHeaderNavigationMap = [
  {
    text: 'Customers',
    customerPath: PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
  },
  {
    text: 'Ledgers',
    customerPath: PRINCIPAL_COMMERCE_APP_ROUTES.LEDGERS_LIST,
  },
  {
    text: 'Products',
    customerPath: PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
  },
  {
    text: 'Schemes',
    customerPath: PRINCIPAL_COMMERCE_APP_ROUTES.SCHEMES_LIST,
  },
  {
    text: 'Orders',
    customerPath: PRINCIPAL_COMMERCE_APP_ROUTES.ORDERS_LIST,
  },
  {
    text: 'Returns',
    customerPath: PRINCIPAL_COMMERCE_APP_ROUTES.RETURNS_LIST,
  },
  {
    text: 'Invoices',
    disabled: true,
  },
];
