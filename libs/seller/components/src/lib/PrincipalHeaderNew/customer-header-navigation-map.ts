import { ALL_ROUTES } from '@zonofi/shared';

export const customerHeaderNavigationMap = (connectedPOD) => [
  {
    text: 'Products',
    navigationProps: ALL_ROUTES.PRODUCTS_LIST,
  },
  {
    text: 'Schemes',
    customerPath: ALL_ROUTES.SCHEMES_LIST,
  },
  {
    text: 'Orders',
    customerPath:
      connectedPOD === 'pharmConnect'
        ? ALL_ROUTES.ORDERS_LIST
        : ALL_ROUTES.ORDER_LIST,
  },
  {
    text: 'Orders',
    customerPath: ALL_ROUTES.ORDER_LIST,
  },
  {
    text: connectedPOD === 'pharmConnect' ? 'Returns' : 'Claims',
    customerPath:
      connectedPOD === 'pharmConnect'
        ? ALL_ROUTES.RETURNS_LIST
        : ALL_ROUTES.CLAIMS_LIST,
  },
  {
    text: 'Claims',
    customerPath: ALL_ROUTES.CLAIMS_LIST,
  },
  {
    text: 'Ledgers',
    customerPath: ALL_ROUTES.LEDGERS_LIST,
  },
  {
    text: 'Cheque Book',
    customerPath: ALL_ROUTES.CHEQUE_BOOK,
    disabled: connectedPOD === 'pharmConnect',
  },
];
