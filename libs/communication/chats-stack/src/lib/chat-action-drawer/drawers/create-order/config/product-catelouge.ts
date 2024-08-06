import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const ProductCatelougeCongfig: Record<any, ColumnConfig> = {
  skuCode: {
    name: 'SKU Code',
    field: 'checkboxNavigate',
    isCheckboxField: true,
  },
  productTitle: {
    name: 'Product Title',
    field: 'component',
  },
  moq: {
    name: 'MOQ',
    alignment: 'flex-end',
  },
  margin: {
    name: 'Margin',
    alignment: 'flex-end',
  },
  tax: {
    name: 'Tax',
    alignment: 'flex-end',
  },
  price: {
    name: 'Price',
    sortField: 'price',
    alignment: 'flex-end',
  },
};
