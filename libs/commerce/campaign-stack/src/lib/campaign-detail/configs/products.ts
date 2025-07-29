import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const productsList: Record<any, ColumnConfig> = {
  productTitle: {
    name: 'Product Title',
    isCheckboxField: true,
    field: 'checkboxText',
  },
  // productTitle: { name: 'Product Title', field: 'multiLine' },
  // categories: { name: 'Categories', field: 'component' },
  price: { name: 'Price' },
  // totalOrders: { name: 'Total Orders' },
  // totalQty: { name: 'Total Quantity' },
  // totalOrderValue: { name: 'Total Order Value' },
  actions: {
    name: 'Actions',
    isComponent: true,
  },
};
