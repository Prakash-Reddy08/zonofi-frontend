import { ColumnConfig, CFATrackPODetailsColumnKey } from '@zonofi/shared';

export const cfaTrackPODetailsConfig: Record<
  CFATrackPODetailsColumnKey,
  ColumnConfig
> = {
  sequence: {
    name: 'Sequence',
    sortField: 'sequence',
  },
  skuCode: {
    name: 'SKU Code',
    field: 'textWithImage',
    isHyperlink: true,
  },
  status: {
    name: 'Status',
  },
  dtProductTitle: {
    name: 'DT Product Title',
    isComponent: true,
  },
  productTitle: {
    name: 'Product Title',
    isComponent: true,
  },
  pts: { name: 'PTS', alignment: 'flex-end', sortField: 'pts' },
  uploadedQty: {
    name: 'Uploaded Qty',
    alignment: 'flex-end',
    sortField: 'uploadedQty',
  },
  orderedQty: {
    name: 'Ordered Qty',
    alignment: 'flex-end',
    sortField: 'orderedQuantity',
    field: 'addToOrder',
    isComponent: true,
  },
  orderNo: {
    name: 'Order No.',
    field: 'textWithImage',
    isHyperlink: true,
  },
  tax: {
    name: 'Tax',
    alignment: 'flex-end',
    sortField: 'tax',
  },
  roundedAmount: {
    name: 'Rounded Amt',
    sortField: 'roundedAmount',
    alignment: 'flex-end',
  },
  orderSaving: {
    name: 'Order Saving',
    alignment: 'flex-end',
    sortField: 'orderSavings',
  },
  packSize: {
    name: 'Pack Size',
    alignment: 'flex-end',
    sortField: 'packSize',
  },
  coNo: {
    name: 'Co No.',
  },

  orderedAmt: {
    name: 'Ordered Amt',
    alignment: 'flex-end',
    sortField: 'orderedAmt',
  },
  divisions: {
    name: 'Divisions',
    isAdditional: true,
    isVisible: false,
  },

  cfa: {
    name: 'CFA',
    isAdditional: true,
    isVisible: false,
  },
  invoicedItems: {
    name: 'Invoiced Items',
    isAdditional: true,
    isVisible: false,
    alignment: 'flex-end',
  },
  invoicedValue: {
    name: 'Invoiced Value',
    isAdditional: true,
    isVisible: false,
    alignment: 'flex-end',
  },
  actions: {
    name: '',
    alignment: 'flex-end',
  },
};
