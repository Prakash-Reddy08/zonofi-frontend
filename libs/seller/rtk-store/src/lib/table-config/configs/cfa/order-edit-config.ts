import { ColumnConfig, OrderEditColumnKey } from '@zonofi/shared';

export const orderEditConfig: Record<OrderEditColumnKey, ColumnConfig> = {
  skuCode: {
    name: 'SKU Code',
    field: 'textWithImage'
  },
  productTitle: {
    name: 'Product Title',
    field: 'textWidOfferTooltip',
  },
  pts: {
    name: 'PTS',
    sortField: 'pts',
    alignment: 'flex-end',
  },
  uploadedQty: {
    name: 'Uploaded Qty',
    alignment: 'flex-end',
    sortField: 'orderedQty',
  },
  orderedQty: {
    name: 'Ordered Qty',
    field: 'addToOrder',
    alignment: 'flex-end',
  },
  orderedAmt: {
    name: 'Ordered Amt',
    alignment: 'flex-end',
    sortField: 'proratedLinePriceWithTax',
  },
  multiMapping: {
    name: 'Multi Mapping',
  },
  orderSaving: {
    name: 'Order Saving',
    alignment: 'flex-end',
    isAdditional: true,
    isVisible: false,
  },
  headerDivision: {
    name: 'Header Division',
    isAdditional: true,
    isVisible: false,
  },
  scheme: {
    name: 'Scheme',
    isAdditional: true,
    isVisible: false,
  },
  division: {
    name: 'Division',
    isAdditional: true,
    isVisible: false,
  },
  actions: {
    name: '',
    alignment: 'flex-end',
  },
};
