import { ColumnConfig, CfaReturnDetailsNoteGenerateColumnKey } from '@zonofi/shared';

export const cfaReturnDetailsNoteGeneratedConfig: Record<
CfaReturnDetailsNoteGenerateColumnKey,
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
    alignment: 'flex-end',
    field: 'creditNoteAmount'
  },
  type: { name: 'Type', sortField: '' },
  status: { name: 'Status' },
  cfaRemarks: { name: 'CFA Remarks', field: 'component' },
};
