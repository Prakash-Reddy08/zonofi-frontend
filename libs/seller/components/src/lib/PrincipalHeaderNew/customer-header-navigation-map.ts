import { ALL_ROUTES } from '@zonofi/shared';

export const customerHeaderNavigationMap = [
  {
    text: 'Products',
    navigationProps: ALL_ROUTES.PRODUCTS_LIST
  },
  {
    text: 'Schemes',
    navigationProps: ALL_ROUTES.SCHEMES_LIST

  },
  {
    text: 'Orders',
    onlyPharma: true,
    navigationProps: ALL_ROUTES.ORDERS_LIST
  },
  {
    text: 'Orders',
    onlyZono: true,
    navigationProps: ALL_ROUTES.ORDER_LIST
  },
  {
    text: 'Returns',
    onlyPharma: true,
    navigationProps: ALL_ROUTES.RETURNS_LIST
  },
  {
    text: 'Claims',
    onlyZono: true,
    navigationProps: ALL_ROUTES.CLAIMS_LIST
  },
  {
    text: 'Ledgers',
    navigationProps: ALL_ROUTES.LEDGERS_LIST
  },
  {
    text: 'Cheque Book',
    disabled: true,
    onlyPharma: true,
    navigationProps: ALL_ROUTES.SCHEMES_LIST
  },
  {
    text: 'Cheque Book',
    onlyZono: true,
    navigationProps: ALL_ROUTES.CHEQUE_BOOK
  },
];
