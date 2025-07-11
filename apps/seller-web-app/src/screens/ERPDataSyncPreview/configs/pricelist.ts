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
  productTitle: {
    name: 'Product Title',
  },
  productPts: {
    name: 'Price',
  },
  productPtr: {
    name: 'Price with Margin',
  },
  //   customers: {
  //     name: 'Customers',
  //     isComponent: true,
  //   },
  mappingStatus: {
    name: 'Mapping Status',
  },
  reason: {
    name: 'Reason',
    field: 'component',
  },
  taskStatus: {
    name: 'Task Status',
  },
};
