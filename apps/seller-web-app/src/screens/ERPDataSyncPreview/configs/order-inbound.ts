import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const ERPDataSyncOrderInboundConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
    alignment: 'flex-end',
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
  reason: {
    name: 'Reason',
    field: 'component',
  },
  taskStatus: {
    name: 'Task Status',
  },
};
