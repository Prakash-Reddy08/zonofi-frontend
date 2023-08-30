import { ColumnConfig, LedgerColumnKey } from '@zonofi/shared';

export const ledgerConfig: Record<LedgerColumnKey, ColumnConfig> = {
  documentNumber: {
    name: 'Document Number',
  },
  date: {
    name: 'Date',
    sortField: 'transactionDate'
  },
  documentType: {
    name: 'Document Type',
  },
  credited: {
    name: 'Credited',
    alignment: 'flex-end',
  },
  debited: {
    name: 'Debited',
    alignment: 'flex-end',
  },
  balance: {
    name: 'Balance',
    alignment: 'flex-end',
  },
  action: {
    name: '',
    alignment: 'center'
  }
};
