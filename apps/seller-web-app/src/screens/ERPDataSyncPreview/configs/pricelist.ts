import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const ERPDataSyncPricelistConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
  },
  updateData: {
    name: 'Update Data',
  },
  priceListName: {
    name: 'Price List Name',
  },
  priceListCode: {
    name: 'Code',
  },
  productSku: {
    name: 'SKU',
  },
  productPts: {
    name: 'Price',
  },
  customers: {
    name: 'Customers',
    isComponent: true,
  },
};
