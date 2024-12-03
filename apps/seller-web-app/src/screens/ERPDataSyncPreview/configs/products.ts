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
    headerExtra: {
      type: 'info',
      details:
        'A unique identification number for each product in any alphanumeric format.',
      title: 'SKU Code',
    },
  },
  sku: {
    name: 'SKU',
    field: 'component',
  },
  // buyingPrice: {
  //   name: 'Buying Price',
  //   alignment: 'flex-end',
  // },
  sellingPrice: {
    name: 'Selling Price',
    alignment: 'flex-end',
  },
  // margin: {
  //   name: 'Margin',
  //   alignment: 'flex-end',
  // },
  // packSize: {
  //   name: 'Pack Size',
  //   alignment: 'flex-end',
  // },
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
