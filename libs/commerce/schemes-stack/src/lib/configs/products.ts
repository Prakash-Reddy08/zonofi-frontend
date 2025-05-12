import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const productList: Record<any, ColumnConfig> = {
  productTitle: {
    name: 'Product Title',
    field: 'checkboxText',
  },
  buyingPrice: {
   name: 'Buying Price',
  },
  sellingPrice: {
    name: 'Selling Price',
  },
  packSize: {
    name: 'Pack Size',
  },
  status: {
    name: 'Status',
    isComponent: true,
    alignment: 'flex-end',
   },
};
