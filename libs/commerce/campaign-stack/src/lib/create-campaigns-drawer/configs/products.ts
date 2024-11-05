import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const productList: Record<any, ColumnConfig> = {
  sku: {
    name: 'SKU Code',
    isCheckboxField: true,
  },
  productTitle: {
    name: 'Product Title',
  },
  categories: {
    name: 'Categories',
    field: 'component',
  },
  sent: {
    name: 'Sent',
  },
  price: {
    name: 'Price',
  },
};
