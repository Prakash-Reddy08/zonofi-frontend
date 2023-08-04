import { BatchNumberLookupColumnKey, ColumnConfig } from '@zonofi/shared';

export const batchNumberLookupConfig: Record<
  BatchNumberLookupColumnKey,
  ColumnConfig
> = {
  batchNumber: {
    name: 'Batch Number',
  },
  productTitle: {
    name: 'Product Title & SKU Code',
    field: 'multiLine',
  },
  pts: {
    name: 'pts',
  },
  expiryDate: {
    name: 'Expiry Date',
  },
  category: {
    name: 'Category',
  },
  returnQty: {
    name: 'Return Qty',
  },
  status: {
    name: '',
    alignment: 'flex-end',
  },
};
