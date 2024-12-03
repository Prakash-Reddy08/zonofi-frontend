import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const productsList: Record<any, ColumnConfig> = {
  skuCode: {
    name: 'SKU Code',
    isHyperlink: true,
    field: 'checkboxNavigate',
  },
  // productTitle: { name: 'Product Title', field: 'multiLine' },
  // categories: { name: 'Categories', field: 'component' },
  price: {name: 'Price'},
  totalOrders: {name: 'Total Orders'},
  totalQty: {name:'Total Quantity'},
  totalOrderValue: {name: 'Total Order Value'},
  actions: {
    name: 'Actions',
    isComponent: true
  }
};
