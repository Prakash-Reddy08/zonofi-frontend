import { ChatActionViewOrderColumnKey, ColumnConfig } from '@zonofi/shared';

export const chatActionViewOrderConfig: Record<
  ChatActionViewOrderColumnKey,
  ColumnConfig
> = {
  skuCode: { name: 'SKU Code' },
  title: {
    name: 'Product Title',
    field: 'multiLine',
  },
  moq: {
    name: 'MOQ',
    alignment: 'flex-end',
    sortField: 'MOQ',
  },
  quantity: {
    name: 'Quantity',
    alignment: 'flex-end',
    sortField: 'quantity',
  },
  total: {
    name: 'Total',
    alignment: 'flex-end',
    sortField: 'totalWithTax',
  },
};
