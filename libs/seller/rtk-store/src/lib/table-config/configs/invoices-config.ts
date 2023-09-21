import { ColumnConfig, InvoicesColumnKey } from '@zonofi/shared';

export const InvoicesConfig: Record<InvoicesColumnKey, ColumnConfig> = {
  invoiceNumber: {
    name: 'Invoice Number',
    isCheckboxField: true,
    isComponent: true,
  },
  invoiceDate: {
    name: 'Invoice Date',
    sortField: 'invoiceDate',
    alignment: 'flex-end',
  },
  status: {
    name: 'Status',
    isComponent: true,
    
  },
  dueDate: {
    name: 'Due Date',
    sortField: 'dueDate',
    alignment: 'flex-end',
  },
  invoiceAmount: {
    name: 'Invoice Amount',
    sortField: 'invoiceAmount',
    alignment: 'flex-end',
  },

  amountPaid: {
    name: 'Amount Paid',
    sortField: 'paidAmount',
    alignment: 'flex-end',
  },
  paymentId: {
    name: 'Payment ID',
  },
  orderNumber: {
    name: 'Order Number',
  },
  coNumber: {
    name: 'CO Number',
  },
  action: {
    name: '',
    alignment: 'center',
  },
};
