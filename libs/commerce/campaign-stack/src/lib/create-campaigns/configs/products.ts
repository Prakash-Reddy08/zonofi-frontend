import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const productList: Record<any, ColumnConfig> = {
  productTitle: {
    name: 'Product Title',
    isCheckboxField: true,
    field: 'checkboxText',
  },
  status: {
    name: 'Status',
    isComponent: true,
  },
  scheme: {
    name: 'Scheme',
    isComponent: true,
  },
  moq: {
    name: 'MOQ',
  },
  price: {
    name: 'Price',
  },
};
