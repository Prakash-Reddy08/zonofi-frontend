import {
  PHARMA_CUSTOMER_ROUTES,
  PHARMA_CUSTOMER_ROUTES_VARIABLES,
} from '@zonofi/shared';

export const headerNavigationMap = {
  products: {
    text: 'Products',
    customerPath: PHARMA_CUSTOMER_ROUTES.PRODUCTS_LIST,
    disabled: false,
  },
  schemes: {
    text: 'Schemes',
    customerPath: PHARMA_CUSTOMER_ROUTES.SCHEMES_LIST,
    disabled: false,
  },
  orders: {
    text: 'Orders',
    customerPath: PHARMA_CUSTOMER_ROUTES.ORDERS_LIST,
    disabled: false,
  },
  claims: {
    text: 'Claims',
    // customerPath: PHARMA_CUSTOMER_ROUTES.LEDGERS_LIST,
    disabled: true,
  },
  ledgers: {
    text: 'Ledgers',
    customerPath: PHARMA_CUSTOMER_ROUTES.LEDGERS_LIST,
    disabled: false,
  },
  chequeBook: {
    text: 'Cheque Book',
    // customerPath: PHARMA_CUSTOMER_ROUTES.LEDGERS_LIST,
    disabled: true,
  },
};
