import { ColumnConfig, PrincipalOrdersColumnKey } from '@zonofi/shared';

export const principalOrderConfig: Record<
  PrincipalOrdersColumnKey,
  ColumnConfig
> = {
  orderNo: {
    name: 'Order No.',
    field: 'textWithImage',
    isHyperlink: true,
  },
  poNo: { name: 'PO Number' },
  orderDate: {
    name: 'Order Date',
    sortField: 'orderDate',
    isVisible: true,
  },
  status: { name: 'Status' },
  coNo: { name: 'CO No.' },
  skuCount: {
    name: 'SKU Count',

    sortField: 'skuCount',
    alignment: 'flex-end',
  },
  orderedValue: {
    name: 'Ordered Amt',

    sortField: 'orderedAmount',
    alignment: 'flex-end',
  },
  orderSaving: {
    name: 'Order Saving',

    sortField: 'orderSavings',
    alignment: 'flex-end',
  },
  invoiceNo: {
    name: 'Invoice No.',
  },
  invoicedQty: {
    name: 'Invoiced Qty',

    sortField: 'invoicedQty',
    alignment: 'flex-end',
  },
  invoicedAmt: {
    name: 'Invoiced Amt',

    sortField: 'invoicedAmount',
    alignment: 'flex-end',
  },
  download: {
    name: '',
    field: 'download',
    isComponent: true,
    isActionable: true,
  },
  subTotal: {
    name: 'Sub Total',
    isVisible: false,
    isAdditional: true,
  },
  orderedBy: {
    name: 'Ordered By',
    isVisible: false,
    isAdditional: true,
  },
  totalQty: {
    name: 'Total Qty',
    isVisible: false,
    isAdditional: true,
  },
  totalOrderValue: {
    name: 'Total Order Value',
    isVisible: false,
    isAdditional: true,
  },
  orderSavings: {
    name: 'Order Savings',
    isVisible: false,
    isAdditional: true,
  },
  divisions: {
    name: 'Divisions',
    isVisible: false,
    isAdditional: true,
  },
  cfa: {
    name: 'CFA',
    isVisible: false,
    isAdditional: true,
  },
  invoicedItems: {
    name: 'Invoiced Items',
    isVisible: false,
    isAdditional: true,
    alignment: 'flex-end',
  },
  invoicedValue: {
    name: 'Invoiced Value',
    isVisible: false,
    isAdditional: true,
    alignment: 'flex-end',
  },
  orderValue: {
    name: 'Order Value',
    isVisible: false,
    isAdditional: true,
    alignment: 'flex-end',
  },
  headerDivision: {
    name: 'Header Division',
    isAdditional: true,
    isVisible: false,
  },
};
