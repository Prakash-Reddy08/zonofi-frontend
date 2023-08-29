import { ColumnConfig, CfaReturnDetailsColumnKey } from '@zonofi/shared';

export const cfaDraftReturnConfig: Record<
  CfaReturnDetailsColumnKey,
  ColumnConfig
> = {
  batchNumber: { name: 'Batch Number' },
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
  },
  type: { name: 'Type', sortField: '' },
  status: { name: 'Status' },
  headDivisionName:{name:'Head Division Name'},
  cfaRemarks: { name: 'CFA Remarks' },
};
