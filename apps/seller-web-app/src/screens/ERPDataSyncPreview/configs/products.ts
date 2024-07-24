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
    alignment: 'flex-end',
  },
  sellingPrice: {
    name: 'Selling Price',
    alignment: 'flex-end',
  },
  margin: {
    name: 'Margin',
    alignment: 'flex-end',
  },
  packSize: {
    name: 'Pack Size',
    alignment: 'flex-end',
  },
  mappingStatus: {
    name: 'Mapping Status',
    isComponent: true,
    alignment: 'center',
  },
};
