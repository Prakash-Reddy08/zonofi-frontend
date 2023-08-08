import { ColumnConfig, CfaReturnDetailsColumnKey } from '@zonofi/shared';

export const cfaReturnDetailsConfig: Record<
  CfaReturnDetailsColumnKey,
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
    sortField: 'orderedQty',
  },
  type: { name: 'Type', sortField: '' },
  status: { name: 'Status' },
};
