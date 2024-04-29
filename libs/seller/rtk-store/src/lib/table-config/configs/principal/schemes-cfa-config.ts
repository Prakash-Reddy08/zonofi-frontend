import { ColumnConfig, SchemesCfaColumnKey } from '../../model';

export const schemesCfaConfig: Record<SchemesCfaColumnKey, ColumnConfig> = {
  cfa: {
    name: 'CFA Name & ID',
    field: 'multiLine',
  },
  currentStock: {
    name: 'Current Stock',
    sortField: 'currentStock',
  },
};
