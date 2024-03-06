import { ChatActionViewOrderEditColumnKey, ColumnConfig } from '@zonofi/shared';

export const chatActionViewOrderEditConfig: Record<
  ChatActionViewOrderEditColumnKey,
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
    field: 'component',
  },
  total: {
    name: 'Total',
    alignment: 'flex-end',
    sortField: 'totalWithTax',
  },
  action: { name: '', field: 'component' },
};
