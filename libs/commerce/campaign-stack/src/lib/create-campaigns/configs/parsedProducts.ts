import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const parsedProductList: Record<any, ColumnConfig> = {
  productTitle: {
    name: 'Product Title',
    isComponent: true,
  },
  MOQ: {
    name: 'MOQ',
  },
  price: {
    name: 'price',
    field: 'component',
  },

  action: {
    name: '',
    alignment: 'flex-end',
    isComponent: true,
  },
};
