import { ColumnConfig, LedgerColumnKey } from '@zonofi/shared';

export const ledgerConfig: Record<LedgerColumnKey, ColumnConfig> = {
  documentNumber: {
    name: 'Document Number',
    sortField: 'documentNumber',
    headerExtra: {
      type: 'info',
      details: 'Ledger transaction Number',
      title: 'DOCUMENT TYPE',
    },
  },
  date: {
    name: 'Date',
    sortField: 'date',
  },
  division: {
    name: 'Division',
    sortField: 'division',
    headerExtra: {
      type: 'info',
      details: '',
      title: '  Division',
    },
  },
  documentType: {
    name: 'Document Type',
    sortField: 'documentType',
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
    sortField: 'credited',
  },
  debited: {
    name: 'Debited',
    alignment: 'flex-end',
    headerExtra: {
      type: 'info',
      details: 'Debited amount: Payment & Credit Note Transaction',
      title: 'DEBITED',
    },
    sortField: 'debited',
  },
  balance: {
    name: 'Balance',
    alignment: 'flex-end',
    headerExtra: {
      type: 'info',
      details: 'Remaining amount to pay',
      title: 'BALANCE',
    },
    sortField: 'balance',
  },
  referenceNumber: {
    name: 'Reference Number',
    sortField: 'referenceNumber',
  },
  clearingDate: {
    name: 'Clearing Date',
    sortField: 'clearingDate',
    // isAdditional: true,
    // isVisible: false,
  },
  clearingDocNumber: {
    name: 'Clearing Doc',
    sortField: 'clearingDoc',
  },
  invoiceReference: {
    name: 'Invoice Reference',
    sortField: 'invoiceReference',
  },
  action: {
    name: '',
    alignment: 'flex-end',
  },
};
