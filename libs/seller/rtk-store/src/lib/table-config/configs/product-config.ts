import { ColumnConfig, ProductsColumnKey } from '@zonofi/shared';

export const productConfig: Record<ProductsColumnKey, ColumnConfig> = {
  skuCode: { name: 'SKU Code' },
  status: { name: 'Status' },
  productTitle: { name: 'Product Title' },
  pts: { name: 'PTS' },
  currentStock: { name: 'Current Stock', field: 'stock' },
  taxCategory: {
    name: 'Tax Category',
    field: 'taxCategory.name',
  },
  cfaInventory: {
    name: 'CFA Inventory',
    field: 'cfaInventory',
  },
  moq: { name: 'MOQ', field: 'minOrderQty' },
  addToCart: { name: 'Action', field: '' },
};
