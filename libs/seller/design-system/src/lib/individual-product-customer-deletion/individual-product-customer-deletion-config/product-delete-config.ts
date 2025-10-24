import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const productDeleteConfig: Record<any, ColumnConfig> = {
  productTitle: {
    name: 'Product Title',
    isCheckboxField: true,
    field: 'checkboxNavigate',
  },
  moq: {
    name: 'MOQ',
  },
  price: {
    name: 'Price',
  },
};
