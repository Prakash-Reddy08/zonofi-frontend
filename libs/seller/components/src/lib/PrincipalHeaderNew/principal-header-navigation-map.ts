import {
  PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES,
  PHARMA_ROUTES,
  PHARMA_ROUTES_VARIABLES,
} from '@zonofi/shared';

export const principalHeaderNavigationMap = {
  customers: {
    text: 'Customers',
    customerPath: PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
    disabled: false,
  },
  ledgers: {
    text: 'Ledgers',
    customerPath: PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES.LEDGERS_LIST,
    disabled: false,
  },
  products: {
    text: 'Products',
    customerPath: PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
    disabled: false,
  },
  schemes: {
    text: 'Schemes',
    customerPath: PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES.SCHEMES_LIST,
    disabled: false,
  },
  orders: {
    text: 'Orders',
    customerPath: PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES.ORDERS_LIST,
    disabled: false,
  },
  returns: {
    text: 'Returns',
    customerPath: PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES.RETURNS_LIST,
    disabled: false,
  },
  claims: {
    text: 'Invoices',
    // customerPath: PHARMA_ROUTES.LEDGERS_LIST,
    disabled: true,
  },
};
