import { ColumnConfig, LedgerColumnKey } from '@zonofi/shared';

export const ledgerConfig: Record<LedgerColumnKey, ColumnConfig> = {
  documentNumber: {
    name: 'Document Number',
    headerExtra: {
      type: 'info',
      details: 'Ledger transaction Number',
      title: 'DOCUMENT TYPE',
    },
  },
  date: {
    name: 'Date',
    // sortField: 'transactionDate',
  },
  documentType: {
    name: 'Document Type',
    headerExtra: {
      type: 'info',
      details: 'Ledger transaction Type',
      title: 'DOCUMENT TYPE',
    },
  },
  credited: {
    name: 'Credited',
    alignment: 'flex-end',
    headerExtra: {
      type: 'info',
      details: 'Credited amount: Invoice & Debit Note Transaction',
      title: 'CREDITED',
    },
  },
  debited: {
    name: 'Debited',
    alignment: 'flex-end',
    headerExtra: {
      type: 'info',
      details: 'Debited amount: Payment & Credit Note Transaction',
      title: 'DEBITED',
    },
  },
  balance: {
    name: 'Balance',
    alignment: 'flex-end',
    headerExtra: {
      type: 'info',
      details: 'Remaining amount to pay',
      title: 'BALANCE',
    },
  },
  action: {
    name: '',
    alignment: 'flex-end',
  },
};
