import {
  CUSTOMER_COMMERCE_APP_ROUTES,
  PERMISSIONS_LIST,
  PRINCIPAL_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';

export const principalHeaderNavigationMap = [
  {
    text: 'Customers',
    navigationProps: {
      path: PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
      permissions: PERMISSIONS_LIST.CUSTOMERS_LIST.permissions,
      method: () => {},
    },
  },
  {
    text: 'Ledgers',
    navigationProps: {
      path: PRINCIPAL_COMMERCE_APP_ROUTES.LEDGERS_LIST,
      permissions: CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.permissions,
      method: () => {},
    },
  },
  {
    text: 'Products',
    navigationProps: {
      path: PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
      permissions: CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions,
      method: () => {},
    },
  },
  {
    text: 'Schemes',
    navigationProps: {
      path: PRINCIPAL_COMMERCE_APP_ROUTES.SCHEMES_LIST,
      permissions: CUSTOMER_COMMERCE_APP_ROUTES.SCHEMES_LIST.permissions,
      method: () => {},
    },
  },
  {
    text: 'Orders',
    navigationProps: {
      path: PRINCIPAL_COMMERCE_APP_ROUTES.ORDERS_LIST,
      permissions: CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.permissions,
      method: () => {},
    },
  },
  {
    text: 'Returns',
    navigationProps: {
      path: PRINCIPAL_COMMERCE_APP_ROUTES.RETURNS_LIST,
      permissions: CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.permissions,
      method: () => {},
    },
  },
  {
    text: 'Invoices',
    disabled: true,
    navigationProps: {
      path: PRINCIPAL_COMMERCE_APP_ROUTES.RETURNS_LIST,
      permissions: PERMISSIONS_LIST.INVOICES_LIST.permissions,
      method: () => {},
    },
  },
];
