import { ColumnConfig, SchemesCfaColumnKey } from '@zonofi/shared';

export const schemesCfaConfig: Record<SchemesCfaColumnKey, ColumnConfig> = {
    cfa : {
    name: 'CFA Name & ID',
    field: 'multiLine',
    },
    currentStock: {
      name: 'Current Stock',
      sortField: 'currentStock'
    }
};