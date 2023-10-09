import { ColumnConfig, ProductsCfaColumnKey } from '@zonofi/shared';

export const productsCfaConfig: Record<ProductsCfaColumnKey, ColumnConfig> = {
    cfa : {
    name: 'CFA Name & ID',
    field: 'multiLine',
    },
    currentStock: {
      name: 'Current Stock',
      sortField: 'currentStock'
    }
};
