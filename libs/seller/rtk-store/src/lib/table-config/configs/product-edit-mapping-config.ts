import { ColumnConfig, ProductEditMappingColumnKey } from '@zonofi/shared';

export const productEditMappingConfig: Record<ProductEditMappingColumnKey, ColumnConfig> = {
  skuCode: {
    name: 'SKU Code',
    isCheckboxField: true,
    isComponent: true,
  },
  productTitle: {
    name: 'Product Title',
    isComponent: true,
  },
  pts: {
    name: 'PTS',
    sortField: 'PTS',
    alignment: 'flex-end',
  },

  packSize: {
    name: 'Pack Size',
  },
  customers: {
    name: 'Customers',
  },

  actions: { name: '', alignment: 'flex-end', isComponent: true },
};
