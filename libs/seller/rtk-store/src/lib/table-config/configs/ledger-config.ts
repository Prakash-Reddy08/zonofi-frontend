import { ColumnConfig, LedgerColumnKey } from '@zonofi/shared';

export const ledgerConfig: Record<
  LedgerColumnKey,
  ColumnConfig
> = {
  documentNumber: {
    name: 'Document Number',
  },
  date: {
    name: 'Date',
    sortField: 'date',
  },
  documentType: {
    name: 'Document Type',
  },
  credited: {
    name: 'Credited',
    sortField: 'credit',
    alignment: 'flex-end'
  },
  debited: {
    name: 'Debited',
    sortField: 'debit',
    alignment: 'flex-end'
  },
  balance: {
    name: 'Balance',
    sortField: 'balance',
    alignment: 'flex-end'
  },
};
