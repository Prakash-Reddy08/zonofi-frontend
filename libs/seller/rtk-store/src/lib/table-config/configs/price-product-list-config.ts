import { ColumnConfig, PriceProductListColumnKey } from '../model';

export const PriceProductListConfig: Record<
  PriceProductListColumnKey,
  ColumnConfig
> = {
  sNo: {
    name: 'S. No',
  },
  skuCode: {
    name: 'SKU Code',
    field: 'NavigateLink',
  },
  productTitle: {
    name: 'Product Title',
  },
  status: {
    name: 'Status',
  },
  categories: {
    name: 'Categories',
  },
  sellingPrice: {
    name: 'Your Selling Price',
    field: 'component'
  },
  marginPrice: {
    name: 'Price with Margin',
    field: 'component'
  },
};
