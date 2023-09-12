import { ColumnConfig, CustomerReturnNoteGeneratedColumnKey } from '@zonofi/shared';

export const customerReturnNoteGeneratedConfig: Record<
  CustomerReturnNoteGeneratedColumnKey,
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
  returnCoNo: { name: 'Return CO No.' },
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
  creditNoteNumber: {
    name: 'Credit Note Number',
    field: 'creditNoteNumber'
  },
  creditNoteDate: {
    name: 'Credit Note Date',
    field: 'creditNoteDate'
  },
  creditNoteAmount: {
    name: 'Credit Note Amount',
    field: 'creditNoteAmount',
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
