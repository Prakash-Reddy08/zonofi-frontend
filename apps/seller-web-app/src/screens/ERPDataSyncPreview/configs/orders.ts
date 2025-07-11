import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const ERPDataSyncOrderConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
  },
  customerName: {
    name: 'Customer Name',
  },
  reason: {
    name: 'Reason',
    field: 'component',
  },
  taskStatus: {
    name: 'Task Status',
  },
};
