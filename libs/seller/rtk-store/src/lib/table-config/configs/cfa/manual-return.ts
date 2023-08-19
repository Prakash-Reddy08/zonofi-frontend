import { ColumnConfig, CfaReturnDetailsEditColumnKey } from '@zonofi/shared';

export const cfaManualReturnConfig: Record<
  CfaReturnDetailsEditColumnKey,
  ColumnConfig
> = {
  batchNumber: {
    name: 'Batch Number',
    field: 'dropdown',
  },
  title: {
    name: 'Product Title & SKU Code',
    field: 'multiLine',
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
    sortField: 'qty',
    field: 'textinput',
  },
  type: { name: 'Type', field: 'dropdown', sortField: '' },
  status: { name: 'Status', field: 'dropdown' },
  actions: { name: '', alignment: 'flex-end' },
};
