import { PHARMA_ROUTES, PHARMA_ROUTES_VARIABLES } from '@zonofi/shared';

export const customerHeaderNavigationMap = {
  products: {
    text: 'Products',
    customerPath: PHARMA_ROUTES.PRODUCTS_LIST,
    disabled: false,
  },
  schemes: {
    text: 'Schemes',
    customerPath: PHARMA_ROUTES.SCHEMES_LIST,
    disabled: false,
  },
  orders: {
    text: 'Orders',
    customerPath: PHARMA_ROUTES.ORDERS_LIST,
    disabled: false,
  },
  claims: {
    text: 'Claims',
    // customerPath: PHARMA_ROUTES.LEDGERS_LIST,
    disabled: true,
  },
  ledgers: {
    text: 'Ledgers',
    customerPath: PHARMA_ROUTES.LEDGERS_LIST,
    disabled: false,
  },
  chequeBook: {
    text: 'Cheque Book',
    // customerPath: PHARMA_ROUTES.LEDGERS_LIST,
    disabled: true,
  },
};
