import { BatchNumberLookupConfig, ColumnConfig, colors } from '@zonofi/shared';

export const batchNumberLookupConfig: Record<BatchNumberLookupConfig, ColumnConfig> = {
  batchNumber: {
    name: 'Batch Number',
  },
  productTitle: {
    name: 'Product Title & SKU Code'
  },
  pts: {
    name: 'pts'
  },
  expiryDate: {
    name: 'Expiry Date'
  },
  category: {
    name: 'Category'
  },
  returnQty: {
    name: 'Return Qty'
  },
  action: {
    name: ''
  }
};
