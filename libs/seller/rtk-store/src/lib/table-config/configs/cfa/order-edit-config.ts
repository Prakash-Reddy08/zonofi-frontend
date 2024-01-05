import { ColumnConfig, OrderEditColumnKey } from '@zonofi/shared';

export const orderEditConfig: Record<OrderEditColumnKey, ColumnConfig> = {
  skuCode: {
    name: 'SKU Code',
    field: 'textWithImage'
  },
  productTitle: {
    name: 'Product Title',
    field: 'textWidOfferTooltip',
    isComponent: true
  },
  pts: {
    name: 'PTS',
    sortField: 'pts',
    alignment: 'flex-end',
  },
  uploadedQty: {
    name: 'Uploaded Qty',
    alignment: 'flex-end',
  },
  orderedQty: {
    name: 'Ordered Qty',
    field: 'addToOrder',
    alignment: 'flex-end',
  },
  orderedAmt: {
    name: 'Ordered Amt',
    alignment: 'flex-end',
  },
  multiMapping: {
    name: 'Multi Mapping',
    sortField: 'multiMapping',
  },
  actions: {
    name: '',
    alignment: 'flex-end',
  },
};
