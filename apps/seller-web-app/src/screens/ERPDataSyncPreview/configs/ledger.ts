import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const ERPDataSyncLedgerConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
  },
  updateData: {
    name: 'Update Data',
  },
  transactionRefNo: {
    name: 'Transaction Ref No.',
    field: 'component',
  },
  paymentDate: {
    name: 'Payment Date',
  },
  paymentId: {
    name: 'Payment ID',
  },
  customerName: {
    name: 'Customer Name',
    field: 'component',
  },
  amountPaid: {
    name: 'Amount Paid',
    field: 'component',
  },
  transactionType: {
    name: 'Transaction Type',
  },
  instrumentNo: {
    name: 'Instrument Number',
    field: 'component',
  },
  bankReferenceNo: {
    name: 'Bank Reference Number',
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
