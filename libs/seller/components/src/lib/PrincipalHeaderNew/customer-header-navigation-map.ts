import { ALL_ROUTES } from '@zonofi/shared';

export const customerHeaderNavigationMap = [
  {
    text: 'Products',
    customerPath: ALL_ROUTES.PRODUCTS_LIST.path,
    disabled: false,
  },
  {
    text: 'Schemes',
    customerPath: ALL_ROUTES.SCHEMES_LIST.path,
    disabled: false,
  },
  {
    text: 'Orders',
    customerPath: ALL_ROUTES.ORDERS_LIST.path,
    disabled: false,
    onlyPharma: true,
  },
  {
    text: 'Orders',
    customerPath: ALL_ROUTES.ORDER_LIST.path,
    disabled: false,
    onlyZono: true,
  },
  {
    text: 'Returns',
    customerPath: ALL_ROUTES.RETURNS_LIST.path,
    disabled: false,
    onlyPharma: true,
  },
  {
    text: 'Claims',
    disabled: false,
    customerPath: ALL_ROUTES.CLAIMS_LIST.path,
    onlyZono: true,
  },
  {
    text: 'Ledgers',
    customerPath: ALL_ROUTES.LEDGERS_LIST.path,
    disabled: false,
  },
  {
    text: 'Cheque Book',
    disabled: true,
    onlyPharma: true,
  },
  {
    text: 'Cheque Book',
    customerPath: ALL_ROUTES.CHEQUE_BOOK.path,
    onlyZono: true,
    disabled: false,
  },
];
