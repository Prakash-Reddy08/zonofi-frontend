import { ColumnConfig, CfaReturnDetailsColumnKey } from '@zonofi/shared';

export const principalReturnDetailsConfig: Record<
  CfaReturnDetailsColumnKey,
  ColumnConfig
> = {
  batchNumber: {
    name: 'Batch Number',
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
  type: { name: 'Type', sortField: '' },
  quantity: {
    name: 'Qty',
    alignment: 'flex-end',
    sortField: 'qty',
  },
  status: { name: 'Status' },
  headDivisionName:{
    name:'Head Division'
  },
  cfaRemarks: {
    name: 'CFA Remarks',
  },
};
