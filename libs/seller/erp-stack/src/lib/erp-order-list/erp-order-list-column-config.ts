import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const bulkOrderUploadConfig: Record<any, ColumnConfig> = {
  customerName: { name: 'Customer List Name' },
  sku: { name: 'SKU' },
  code: { name: 'Code' },
  productTitle: { name: 'Product Title' },
  quantity: { name: 'Quantity' },
  tags: { name: 'Tags' },
  reason: { name: 'Reason' },
};
