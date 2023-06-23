import {  ColumnConfig, ProductsColumnKey } from '@zonofi/shared';


export const productConfig: Record<ProductsColumnKey, ColumnConfig> = {
    skuCode: { name: 'SKU Code', field: 'sku' },
    status: { name: 'Status', field: 'enabled' },
    productTitle: { name: 'Product Title', field: 'name' },
    pts: { name: 'PTS', field: 'price' },
    currentStock: { name: 'Current Stock', field: 'stock' },
    taxCategory: { name: 'Tax Category', field: 'taxCategory.name' },
    cfaInventory: { name: 'CFA Inventory', field: 'cfaInventory' },
    moq: { name: 'MOQ', field: 'minOrderQty' },
    addToCart: { name: 'Action', field: '' },
};
