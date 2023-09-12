import { ColumnConfig, CustomerReturnABCColumnKey } from '@zonofi/shared';

export const CustomerReturnABCConfig: Record<
CustomerReturnABCColumnKey,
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
  returnCoNo: {name: 'Return CO No.'},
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
  },
  type: {
    name: 'Type',
  },
  cfaRemarks: {
    name: 'CFA Remarks',
    field: 'component'
  },
};
