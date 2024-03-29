import { ChatActionViewOrderColumnKey, ColumnConfig } from '@zonofi/shared';

export const chatActionViewOrderConfig: Record<
  ChatActionViewOrderColumnKey,
  ColumnConfig
> = {
  skuCode: { name: 'SKU Code' },
  title: {
    name: 'Product Title',
    field: 'component',
  },
  moq: {
    name: 'MOQ',
    alignment: 'flex-end',
    sortField: 'moq',
  },
  price: {
    name: 'Price',
    alignment: 'flex-end',
    sortField: 'price',
  },
  quantity: {
    name: 'Quantity',
    alignment: 'flex-end',
    sortField: 'quantity',
  },
  total: {
    name: 'Total',
    alignment: 'flex-end',
    sortField: 'total',
  },
  action: { name: '', field: 'component' },
};
