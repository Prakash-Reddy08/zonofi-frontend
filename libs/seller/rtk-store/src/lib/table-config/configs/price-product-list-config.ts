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
  marginPrice: {
    name: 'Price with Margin',
  },
  currentPrice: {
    name: 'Current Price',
  },
  sellingPrice: {
    name: 'Selling Price',
    field: 'component',
    isVisible: true,
  },
  newBuyingPrice: {
    name: 'New Buying Price',
    isVisible: false,
    sortField: 'newBuyingPrice',
  },
  newSellingPrice: {
    name: 'New Selling Price',
    isVisible: false,
    sortField: 'newSellingPrice',
  },
};
