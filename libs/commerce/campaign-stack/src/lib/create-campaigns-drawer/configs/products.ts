import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const productList: Record<any, ColumnConfig> = {
  sku: {
    name: 'SKU Code',
    isCheckboxField: true,
    field: 'checkboxText',
  },
  status: {
   name: 'status',
   isComponent: true
  },
  scheme: {
    name: 'Scheme',
    isComponent: true
  },
  price: {
    name: 'Price',
  },
};
