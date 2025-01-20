import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const ERPDataSyncInvoiceConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
  },
  updateData: {
    name: 'Update Data',
  },
  documentNumber: {
    name: 'Document Number',
  },
  invoiceNumber: {
    name: 'Invoice Number',
  },
  invoiceDate: {
    name: 'Invoice Date',
  },
  // coNumber: {
  //   name: 'IRN',
  // },
  customerName: {
    name: 'Customer Name',
  },
  // customerCode: {
  //   name: 'Customer Code',
  // },
  // dueDate: {
  //   name: 'Due Date',
  // },
  invoiceAmt: {
    name: 'Invoice Amt.',
    alignment: 'flex-end',
  },
  invoiceStatus: {
    name: 'Invoice Status',
    isComponent: true,
    alignment: 'center',
  },
  // amountPaid: {
  //   name: 'Amount Paid',
  //   alignment: 'flex-end',
  // },
  // mappingStatus: {
  //   name: 'Status',
  //   isComponent: true,
  // },
  reason: {
    name: 'Reason',
    field: 'component',
  },
  taskStatus: {
    name: 'Task Status',
  },
};
