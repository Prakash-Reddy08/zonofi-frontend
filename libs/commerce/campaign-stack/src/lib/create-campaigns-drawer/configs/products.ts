import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const productList: Record<any, ColumnConfig> = {
  sku: {
    name: 'SKU Code',
    isCheckboxField: true,
    field: 'checkboxText',
  },
  productTitle: {
    name: 'Product Title',
    field: 'multiLine',
  },
  categories: {
    name: 'Categories',
    field: 'component',
  },
  price: {
    name: 'Price',
  },
};
