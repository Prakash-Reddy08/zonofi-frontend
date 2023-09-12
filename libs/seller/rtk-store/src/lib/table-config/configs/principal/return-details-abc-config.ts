import { ColumnConfig, principalReturnDetailsABCColumnKey } from '@zonofi/shared';

export const principalReturnDetailsABCConfig: Record<
principalReturnDetailsABCColumnKey,
  ColumnConfig
> = {
  batchNumber: {
    name: 'Batch Number',
  },
  title: {
    name: 'Product Title & SKU Code',
    field: 'multiLine',
  },
  returnCoNo: {name : 'Return Co No.'},
  pts: {
    name: 'P. PTS',
    sortField: 'pts',
    alignment: 'flex-end',
  },
  invoiceNumber: {
    name: 'Invoice Number',
  },
  categoryExpiry: { name: 'Category & Expiry', field: 'multiLine' },
  type: { name: 'Type', sortField: '' },
  quantity: {
    name: 'Qty',
    alignment: 'flex-end',
    sortField: 'qty',
  },
  status: { name: 'Status' },
  cfaRemarks: {
    name: 'CFA Remarks',
    field: 'component'
  },
};
