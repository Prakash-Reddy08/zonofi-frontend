import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const ERPDataSyncOrderInboundConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
    alignment: 'flex-end',
  },
  updateData: {
    name: 'Update Data',
    field: 'component',
  },
  customerName: {
    name: 'Customer Name',
  },
  sku: {
    name: 'SKU',
  },
  title: {
    name: 'Product Title',
  },
  qty: {
    name: 'Quantity',
  },
  mappingStatus: {
    name: 'Status',
    isComponent: true,
  },
  reason: {
    name: 'Reason',
    field: 'component',
  },
  taskStatus: {
    name: 'Task Status',
  },
};
