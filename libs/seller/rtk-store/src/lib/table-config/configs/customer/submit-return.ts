import { ColumnConfig, CustomerSubmitReturnColumnKey } from '@zonofi/shared';

export const customerSubmitReturnConfig: Record<
  CustomerSubmitReturnColumnKey,
  ColumnConfig
> = {
  batchNo: { name: 'Batch Number' },
  product: { name: 'Product Title & SKU Code', field: 'multiLine' },
  expiryDate: { name: 'Expiry Date' },
  pts: { name: 'P. PTS' },
  invoiceNo: { name: 'Invoice Number' },
  category: { name: 'Category' },
  returnQty: { name: 'Return Qty', alignment: 'flex-end' },
};
