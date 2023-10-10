import { ALL_ROUTES, CUSTOMER_COMMERCE_APP_ROUTES } from '@zonofi/shared';

export const customerHeaderNavigationMap = (connectedPOD) => [
  {
    text: 'Products',
    navigationProps: CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
  },
  {
    text: 'Schemes',
    navigationProps: CUSTOMER_COMMERCE_APP_ROUTES.SCHEMES_LIST,
  },
  {
    text: 'Orders',
    navigationProps:
      connectedPOD === 'pharmConnect'
        ? CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST
        : ALL_ROUTES.ORDER_LIST,
  },
  {
    text: connectedPOD === 'pharmConnect' ? 'Returns' : 'Claims',
    navigationProps:
      connectedPOD === 'pharmConnect'
        ? CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST
        : ALL_ROUTES.CLAIMS_LIST,
  },
  {
    text: 'Ledgers',
    navigationProps: CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST,
  },
  {
    text: 'Invoices',
    navigationProps:
      connectedPOD === 'pharmConnect'
        ? ALL_ROUTES.INVOICES_LIST_COMMERCE
        : ALL_ROUTES.INVOICE_LIST_COMMERCE,
  },
  // {
  //   text: 'Cheque Book',
  //   navigationProps: ALL_ROUTES.CHEQUE_BOOK,
  //   disabled: true,
  // },
];
