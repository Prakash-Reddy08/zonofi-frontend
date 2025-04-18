import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const parsedProductList: Record<any, ColumnConfig> = {
  productTitle: {
    name: 'Product Title',
    isComponent: true,
  },
  price: {
    name: 'price',
    field: 'component',
  },
  package: {
    name: 'pack Size',
  },
  action: {
    name: '',
    alignment: 'flex-end',
    isComponent: true,
  },
};
