import { ColumnConfig, InvoiceDetailsColumnKey } from '@zonofi/shared';

export const invoiceDetailsConfig: Record<InvoiceDetailsColumnKey, ColumnConfig> = {
  paymentId: {
    name: 'Payment Id',
    isHyperlink: true
  },
  paidOn: {
    name: 'Paid On',
    sortField: 'paidOn',
    alignment: 'flex-end',
  },
  paymentDetails: {
    name: 'Payment Details',
  },
  amountPaid: {
    name: 'Amount Paid',
    sortField: 'paidAmount',
    alignment: 'flex-end',
  },
  amountCleared: {
    name: 'Amount Cleared',
    sortField: 'amountCleared',
    alignment: 'flex-end',
  },
  action: {
    name: '',
    alignment: 'center',
  },
};
