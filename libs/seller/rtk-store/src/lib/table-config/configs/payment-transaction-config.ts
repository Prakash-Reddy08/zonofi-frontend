import { ColumnConfig, PaymentTransactionKey } from '@zonofi/shared';

export const paymentTransactionConfig: Record<
  PaymentTransactionKey,
  ColumnConfig
> = {
  billingDocumentNumber: {
    name: 'Billing Doc No',
    sortField: 'billingDocNo',
    headerExtra: {
      type: 'info',
      details: 'Invoice/Debit Note',
      title: 'Billing Doc No',
    },
  },
  divisionName: {
   name: 'Division',
   sortField: 'division',
  },
  invoiceDate: {
    name: 'Date',
    sortField: 'date',
    headerExtra: {
      type: 'info',
      details: 'Created Date',
      title: 'Invoice Date',
    },
  },
  dueDate: {
    name: 'Due Date',
    sortField: 'dueDate',
    // headerExtra: {
    //   type: 'info',
    //   details: '',
    //   title: 'Due Date',
    // },
  },

  invoiceAmount: {
    name: 'Amount',
    sortField: 'invoiceAmount',
    // headerExtra: {
    //   type: 'info',
    //   details: '',
    //   title: 'Invoice Amount',
    // },
    alignment: 'flex-end',
  },
  amountCleared: {
    name: 'Amount Cleared',
    sortField: 'amountCleared',
    headerExtra: {
      type: 'info',
      details: 'Cleared from the current payment',
      title: 'Amount Cleared',
    },
    alignment: 'flex-end',
  },
  totalSettled: {
    name: 'Total Settled',
    sortField: 'totalSettled',
    headerExtra: {
      type: 'info',
      details: 'Total Doc amount settled',
      title: 'Total Settled',
    },
    alignment: 'flex-end',
  },
  totalPending: {
    name: 'Total Pending',
    sortField: 'totalPending',
    headerExtra: {
      type: 'info',
      details: 'Balance Amount',
      title: 'Total Pending',
    },
    alignment: 'flex-end',
  },
};
