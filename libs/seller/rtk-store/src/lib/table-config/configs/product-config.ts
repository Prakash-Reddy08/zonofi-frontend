import {  ColumnConfig, ProductsColumnKey } from '@zonofi/shared';


export const productConfig: Record<ProductsColumnKey, ColumnConfig> = {
    skuCode: { name: 'SKU Code', field: 'sku' ,isVisible:true},
    status: { name: 'Status', field: 'enabled' ,isVisible:true},
    productTitle: { name: 'Product Title', field: 'name' ,isVisible:true},
    pts: { name: 'PTS', field: 'price' ,isVisible:true},
    currentStock: { name: 'Current Stock', field: 'stock' ,isVisible:true},
    taxCategory: { name: 'Tax Category', field: 'taxCategory.name' ,isVisible:true},
    cfaInventory: { name: 'CFA Inventory', field: 'cfaInventory' ,isVisible:true},
    moq: { name: 'MOQ', field: 'minOrderQty',isVisible:true },
    addToCart: { name: 'Action', field: '' ,isVisible:true},
};
