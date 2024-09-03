import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const ERPDataSyncLedgerConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
  },
  updateData: {
    name: 'Update Data',
  },
  paymentId: {
    name: 'Payment ID',
  },
  paymentDate: {
    name: 'Payment Date',
  },
  customerName: {
    name: 'Customer Name',
  },
  transactionType: {
    name: 'Transaction Type',
  },
  amountPaid: {
    name: 'Amount Paid',
  },
  transactionRefNo: {
    name: 'Transaction Ref No.',
  },
  noOfInvoices: {
    name: 'Invoices',
  },
  mappingStatus: {
    name: 'Status',
    isComponent: true,
  },
};
