import { ALL_ROUTES } from '@zonofi/shared';

export const customerHeaderNavigationMap = {
  products: {
    text: 'Products',
    customerPath: ALL_ROUTES.PRODUCTS_LIST,
    disabled: false,
  },
  schemes: {
    text: 'Schemes',
    customerPath: ALL_ROUTES.SCHEMES_LIST,
    disabled: false,
  },
  orders: {
    text: 'Orders',
    customerPath: ALL_ROUTES.ORDERS_LIST,
    disabled: false,
  },
  returns: {
    text: 'Returns',
    customerPath: ALL_ROUTES.RETURNS_LIST,
    disabled: false,
  },
  claims: {
    text: 'Claims',
    disabled: true,
  },
  ledgers: {
    text: 'Ledgers',
    customerPath: ALL_ROUTES.LEDGERS_LIST,
    disabled: false,
  },
  chequeBook: {
    text: 'Cheque Book',
    disabled: true,
  },
};
