import { ColumnConfig, InvoiceColumnKey } from '../model';

export const InvoiceConfig: Record<InvoiceColumnKey, ColumnConfig> = {
  sNo: {
    name: 'S.No',
  },
  invoiceNumber: {
    name: 'Invoice Number',
  },
  invoiceDate: {
    name: 'Invoice Date',
  },
  coNumber: {
    name: 'CO Number',
  },
  customerName: {
    name: 'Customer Name',
  },
  dueDate: {
    name: 'Due Date',
  },
  invoiceAmt: {
    name: 'Invoice Amt.',
  },
  amountPaid: {
    name: 'Amount Paid',
  },
  paymentID: {
    name: 'Payment ID',
  },
  mappingStatus: {
    name: 'Mapping Status',
    field: 'component',
  },
};
