import { ColumnConfig, CustomerDraftReturnColumnKey } from '@zonofi/shared';

export const customerDraftReturnConfig: Record<
  CustomerDraftReturnColumnKey,
  ColumnConfig
> = {
  batchNumber: { name: 'Batch Number' },
  title: { name: 'Product Title & SKU Code', field: 'multiLine' },
  expiryDate: { name: 'Expiry Date' },
  pts: { name: 'P. PTS', sortField: 'pts' },
  invoiceNumber: { name: 'Invoice Number' },
  category: { name: 'Category' },
  quantity: { name: 'Return Qty', alignment: 'flex-end' },
};
