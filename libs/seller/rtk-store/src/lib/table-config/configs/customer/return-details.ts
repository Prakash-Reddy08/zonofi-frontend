import { ColumnConfig, CustomerReturnDetailsColumnKey } from '@zonofi/shared';

export const customerReturnDetailsConfig: Record<
  CustomerReturnDetailsColumnKey,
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
  expiryDate: {
    name: 'Expiry Date',
    sortField: 'expiryDate',
  },
  invoiceNumber: {
    name: 'Invoice Number',
  },
  pts: {
    name: 'P. PTS',
    sortField: 'pts',
    headerExtra: {
      type: 'info',
      details:
      'Potential value of return good, subject to change based on CFA reconciliation and actual selling price.',
      title: 'Potential PTS',
    },
  },
  category: {
    name: 'Category',
  },
  quantity: {
    name: 'Return Qty',
    alignment: 'flex-end',
    sortField: 'qty',
  },
  type: {
    name: 'Type',
  },
  headDivisionName:{
    name: 'Head Division',
  },
  cfaRemarks: {
    name: 'CFA Remarks',
  },
};
