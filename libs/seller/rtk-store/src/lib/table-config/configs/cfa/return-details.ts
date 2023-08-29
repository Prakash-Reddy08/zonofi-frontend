import { ColumnConfig, CfaReturnDetailsColumnKey } from '@zonofi/shared';

export const cfaReturnDetailsConfig: Record<
  CfaReturnDetailsColumnKey,
  ColumnConfig
> = {
  batchNumber: {
    name: 'Batch Number',
    field: 'multiLine',
  },
  title: {
    name: 'Product Title & SKU Code',
    field: 'multiLine',
  },
  pts: {
    name: 'P. PTS',
    sortField: 'pts',
    alignment: 'flex-end',
    headerExtra: {
      type: 'info',
      details:
        'Potential value of return good, subject to change based on CFA reconciliation and actual selling price.',
      title: 'Potential PTS',
    },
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
  headDivisionName:{
    name:'Head Division'
  },
  cfaRemarks: { name: 'CFA Remarks' }
};
