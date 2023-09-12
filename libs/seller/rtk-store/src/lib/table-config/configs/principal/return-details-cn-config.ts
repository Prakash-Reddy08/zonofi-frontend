import { ColumnConfig, principalReturnDetailsNoteGeneratedColumnKey } from '@zonofi/shared';

export const principalReturnDetailsNoteGenerateConfig: Record<
principalReturnDetailsNoteGeneratedColumnKey,
  ColumnConfig
> = {
  batchNumber: {
    name: 'Batch Number',
  },
  title: {
    name: 'Product Title & SKU Code',
    field: 'multiLine',
  },
  returnCoNo: {name: 'Return Co No.'},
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
  status: { name: 'Status' },
  cfaRemarks: {
    name: 'CFA Remarks',
    field: 'component'
  },
};
