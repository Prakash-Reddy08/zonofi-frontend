import { ColumnConfig, CfaOrdersColumnKey } from '@zonofi/shared';

export const cfaOrderConfig: Record<CfaOrdersColumnKey, ColumnConfig> = {
  orderNo: {
    name: 'Order No.',
    field: 'textWithImage',
    isHyperlink: true,
  },
  poNo: { name: 'PO Number' },
  orderDate: {
    name: 'Order Date',
    sortField: 'orderDate',
  },
  status: { name: 'Status' },
  customerName: { name: 'Customer Name', field: 'avatarNameStatus' },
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
  orderedBy: {
    name: 'Ordered By',
    isVisible: false,
    isAdditional: true,
  },
  bouncedQty: {
    name: 'Bounced Qty',
    isVisible: false,
    isAdditional: true,
  },
  bouncedAmt: {
    name: 'Bounced Amt',
    isVisible: false,
    isAdditional: true,
  },
  totalQty: {
    name: 'Total Qty',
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
  download: {
    name: '',
    isActionable: true,
    isComponent: true
  },
  headerDivision: {
    name: 'Header Division',
    isAdditional: true,
    isVisible: false,
  },
};
