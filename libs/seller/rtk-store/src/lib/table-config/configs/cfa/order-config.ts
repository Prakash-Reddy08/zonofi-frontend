import { ColumnConfig, CfaOrdersColumnKey } from '../../../helpers';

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
  cfa: { name: 'CFA Name' },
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
    alignment: 'flex-end',
    isVisible: false,
    isAdditional: true,
  },
  bouncedAmt: {
    name: 'Bounced Amt',
    alignment: 'flex-end',
    isVisible: false,
    isAdditional: true,
  },
  totalQty: {
    name: 'Total Qty',
    alignment: 'flex-end',
    isVisible: false,
    isAdditional: true,
  },

  orderSavings: {
    name: 'Order Savings',
    alignment: 'flex-end',
    isVisible: false,
    isAdditional: true,
  },
  headerDivision: {
    name: 'Header Division',
    isAdditional: true,
    isVisible: false,
  },
  divisions: {
    name: 'Divisions',
    isVisible: false,
    isAdditional: true,
  },
  download: {
    name: '',
  },
};
