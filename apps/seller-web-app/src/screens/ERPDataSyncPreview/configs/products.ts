import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const ERPDataSyncProductConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
  },
  updateData: {
    name: 'Update Data',
    field: 'component',
  },
  productName: {
    name: 'Product Name',
    field: 'component',
  },
  sku: {
    name: 'SKU',
    field: 'component',
  },
  buyingPrice: {
    name: 'Buying Price',
  },
  sellingPrice: {
    name: 'Selling Price',
  },
  margin: {
    name: 'Margin',
  },
  packSize: {
    name: 'Pack Size',
  },
  mappingStatus: {
    name: 'Mapping Status',
    isComponent: true,
  },
};
