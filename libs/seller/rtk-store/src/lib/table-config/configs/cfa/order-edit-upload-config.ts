import { ColumnConfig, OrderEditUploadColumnKey } from '@zonofi/shared';

export const orderEditUploadConfig: Record<OrderEditUploadColumnKey, ColumnConfig> = {
  sequence: {
    name: 'sequence',
    sortField: 'sequence', 
    alignment: 'flex-end',
  },
  skuCode: {
    name: 'SKU Code',
    field: 'checkboxNavigate',
  },
  dtProductTitle: {
    name: 'DT Product Title',
    isComponent: true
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
    // sortField: 'multiMapping',
  },
  actions: {
    name: '',
    alignment: 'flex-end',
  },
};
