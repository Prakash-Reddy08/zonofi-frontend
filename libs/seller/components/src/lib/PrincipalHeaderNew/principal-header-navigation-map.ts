import { PRINCIPAL_COMMERCE_APP_ROUTES } from '@zonofi/shared';

export const principalHeaderNavigationMap = [
  {
    text: 'Customers',
    navigationProps: PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
  },
  {
    text: 'Ledgers',
    navigationProps: PRINCIPAL_COMMERCE_APP_ROUTES.LEDGERS_LIST,
  },
  {
    text: 'Products',
    navigationProps: PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
  },
  {
    text: 'Schemes',
    navigationProps: PRINCIPAL_COMMERCE_APP_ROUTES.SCHEMES_LIST,
  },
  {
    text: 'Orders',
    navigationProps: PRINCIPAL_COMMERCE_APP_ROUTES.ORDERS_LIST,
  },
  {
    text: 'Returns',
    navigationProps: PRINCIPAL_COMMERCE_APP_ROUTES.RETURNS_LIST,
  },
  {
    text: 'Invoices',
    disabled: true,
  },
];
