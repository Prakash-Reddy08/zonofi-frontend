import { ColumnConfig, CfaOrdersColumnKey } from '@zonofi/shared';

export const cfaOrderConfig: Record<CfaOrdersColumnKey, ColumnConfig> = {
  orderNo: {
    name: 'Order No.',
    field: 'textWithImage',
    isHyperlink: true,
  },
  poNo: { name: 'PO Number', field: 'poNo' },
  orderDate: {
    name: 'Order Date',
    field: 'orderDate',
    sortField: 'orderDate',
  },
  status: { name: 'Status', field: 'status' },
  coNo: { name: 'CO No.', field: 'coNo' },
  skuCount: {
    name: 'SKU Count',
    field: 'skuCount',
    sortField: 'skuCount',
    alignment: 'flex-end',
  },
  orderedValue: {
    name: 'Ordered Amt',
    field: 'totalWithTax',
    sortField: 'orderedAmount',
    alignment: 'flex-end',
  },
  orderSaving: {
    name: 'Order Saving',
    field: 'discount',
    sortField: 'orderSavings',
    alignment: 'flex-end',
  },
  invoicedQty: {
    name: 'Invoiced Qty',
    field: 'invoiceQty',
    sortField: 'invoicedQty',
    alignment: 'flex-end',
  },
  invoicedAmt: {
    name: 'Invoiced Amt',
    field: 'invoiceAmt',
    sortField: 'invoicedAmount',
    alignment: 'flex-end',
  },
  download: {
    name: '',
    field: 'download',
    isActionable: true,
  },
  orderedBy: {
    name: 'Ordered By',
    isVisible: false,
    isAdditional: true,
    field: 'orderedBy',
  },
  bouncedQty: {
    name: 'Bounced Qty',
    isVisible: false,
    isAdditional: true,
    field: 'bouncedQty',
  },
  bouncedAmt: {
    name: 'Bounced Amt',
    isVisible: false,
    isAdditional: true,
    field: 'bouncedAmt',
  },
  totalItems: {
    name: 'Total Items',
    isVisible: false,
    isAdditional: true,
    field: 'totalItems',
  },

  orderSavings: {
    name: 'Order Savings',
    isVisible: false,
    isAdditional: true,
    field: 'orderSavings',
  },
  divisions: {
    name: 'Divisions',
    isVisible: false,
    isAdditional: true,
    field: 'divisions',
  },
};
