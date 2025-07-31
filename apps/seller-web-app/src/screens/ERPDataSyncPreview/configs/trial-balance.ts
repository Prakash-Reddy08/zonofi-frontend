import { ColumnConfig } from '@zonofi/seller-rtk-store';
export const ERPDataSyncTrialBalanceConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
  },
  updateData: {
    name: 'Update Data',
    field: 'component',
  },
  customerCode: {
    name: 'Customer Code',
  },
  customerName: {
    name: 'Customer Name',
  },
  fromDate: {
    name: 'From Date',
  },
  toDate: {
    name: 'To Date',
  },
  openingBalance: {
    name: 'Opening Balance',
  },
  closingBalance: {
    name: 'Closing Balance',
  },
  reason: {
    name: 'Reason',
    field: 'component',
  },
  taskStatus: {
    name: 'Task Status',
  },
};
