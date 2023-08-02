import { PHARMA_ROUTES } from '@zonofi/shared';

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
  returns: {
    text: 'Returns',
    customerPath: PHARMA_ROUTES.RETURN_ORDER,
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
