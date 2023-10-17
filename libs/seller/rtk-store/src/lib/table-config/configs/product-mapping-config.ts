import { ColumnConfig, ProductsMappingColumnKey } from '@zonofi/shared';

export const productMappingConfig: Record<ProductsMappingColumnKey, ColumnConfig> = {
  skuCode: {
    name: 'SKU Code',
    field: 'checkboxNavigate',
    isCheckboxField: true,
  },
  sequence: {
    name: 'Sequence',
  },
  productTitle: {
    name: 'Product Title',
  },
  dtProductTitle: {
    name: 'DT Product Title',
  },
  pts: { name: 'PTS', alignment: 'flex-end', sortField: 'pts' },
  currentStock: {
    name: 'Current Stock',
    alignment: 'flex-end',
    sortField: 'currentStock' 
  },

orderedQty : {
    name : 'Ordered Qty',
    alignment: 'flex-end'
},
packSize: {
  name: 'Pack Size',
  alignment: 'flex-end',
},
status: {
    name: 'Status',
    field: 'component',
    alignment: 'center'
}
};
