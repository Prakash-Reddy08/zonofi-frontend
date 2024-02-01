import { ColumnConfig, TrackPOEditColumnKey } from '@zonofi/shared';

export const trackPoEditConfig: Record<TrackPOEditColumnKey, ColumnConfig> = {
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
  orderNo: {
    name: 'Order No.',
    field: 'textWithImage',
    isHyperlink: true,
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
  tax: {
    name: 'Tax',
    alignment: 'flex-end',
    sortField: 'tax',
  },
  uploadedQty: {
    name: 'Uploaded Qty',
    alignment: 'flex-end',
    sortField: 'uploadedQty',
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
  orderedAmt: {
    name: 'Ordered Amt',
    alignment: 'flex-end',
    sortField: 'orderedAmt',
  },
  orderedQty: {
    name: 'Ordered Qty',
    alignment: 'flex-end',
    sortField: 'orderedQuantity',
    isComponent: true,
  },
};
