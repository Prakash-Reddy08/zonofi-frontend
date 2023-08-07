import { ColumnConfig, CustomerReturnDetailsColumnKey } from '@zonofi/shared';

export const customerReturnDetailsConfig: Record<
  CustomerReturnDetailsColumnKey,
  ColumnConfig
> = {
  batchNumber: {
    name: 'Batch Number',
  },
  title: {
    name: 'Product Title & SKU Code',
    field: 'multiLine',
  },
  quantity: {
    name: 'Qty',
    alignment: 'flex-end',
    sortField: 'orderedQty',
  },
  expiryDate: {
    name: 'Expiry Date',
    sortField: 'date',
  },
  invoiceNumber: {
    name: 'Invoice Number',
  },
  pts: {
    name: 'PTS',
    sortField: 'pts',
  },
  category: {
    name: 'Category',
  },
  cfaType: {
    name: 'CFA Type',
  },
  cfaRemarks: {
    name: 'CFA Remarks',
  },
};
