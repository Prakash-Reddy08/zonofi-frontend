import { ColumnConfig, PaymentTransactionKey } from '@zonofi/shared';

export const paymentTransactionConfig: Record<
  PaymentTransactionKey,
  ColumnConfig
> = {
  invoiceDate: {
    name: 'Invoice Date',
    sortField: 'date',
    headerExtra: {
      type: 'info',
      details: 'Credited amount: Invoice & Debit Note Transaction',
      title: 'Invoice Date',
    },
  },
  dueDate: {
    name: 'Due Date',
    sortField: 'dueDate',
    headerExtra: {
      type: 'info',
      details: 'Credited amount: Invoice & Debit Note Transaction',
      title: 'Due Date',
    },
  },
  invoiceNumber: {
    name: 'Invoice Number',
    headerExtra: {
      type: 'info',
      details: 'Credited amount: Invoice & Debit Note Transaction',
      title: 'Invoice Number',
    },
  },
  transactionType: {
    name: 'Transaction Type',
    headerExtra: {
      type: 'info',
      details: 'Ledger transaction Type',
      title: 'Transaction Type',
    },
  },
  invoiceAmount: {
    name: 'Invoice Amount',
    sortField: 'invoiceAmount',
    headerExtra: {
      type: 'info',
      details: 'Ledger transaction Type',
      title: 'Invoice Amount',
    },
    alignment: 'flex-end',
  },
  amountCleared: {
    name: 'Amount Cleared',
    sortField: 'amountCleared',
    headerExtra: {
      type: 'info',
      details: 'Credited amount: Invoice & Debit Note Transaction',
      title: 'Amount Cleared',
    },
    alignment: 'flex-end',
  },
  totalSettled: {
    name: 'Total Settled',
    sortField: 'totalSettled',
    headerExtra: {
      type: 'info',
      details: 'Credited amount: Invoice & Debit Note Transaction',
      title: 'Total Settled',
    },
    alignment: 'flex-end',
  },
  totalPending: {
    name: 'Total Pending',
    sortField: 'totalPending',
    headerExtra: {
      type: 'info',
      details: 'Credited amount: Invoice & Debit Note Transaction',
      title: 'Total Pending',
    },
    alignment: 'flex-end',
  },
};
