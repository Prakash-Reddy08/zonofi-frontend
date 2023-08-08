import { ColumnConfig, CfaReturnDetailsEditColumnKey } from '@zonofi/shared';

export const cfaReturnDetailsEditConfig: Record<
  CfaReturnDetailsEditColumnKey,
  ColumnConfig
> = {
  batchNumber: {
    name: 'Batch Number',
    field: 'dropdown',
  },
  title: {
    name: 'Product Title & SKU Code',
  },
  pts: {
    name: 'P. PTS',
    sortField: 'pts',
    alignment: 'flex-end',
  },
  invoiceNumber: {
    name: 'Invoice Number',
  },
  categoryExpiry: { name: 'Category & Expiry', field: 'multiLine' },
  quantity: {
    name: 'Qty',
    alignment: 'flex-end',
    sortField: 'orderedQty',
    field: 'textinput',
  },
  type: { name: 'Type', field: 'dropdown', sortField: '' },
  status: { name: 'Status', field: 'dropdown' },
  actions: { name: '' },
};
