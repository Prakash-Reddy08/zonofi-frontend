import { ChatActionViewOrderColumnKey, ColumnConfig } from '@zonofi/shared';

export const chatActionViewOrderConfig: Record<
  ChatActionViewOrderColumnKey,
  ColumnConfig
> = {
  sNo: { name: 'S.No' },
  title: {
    name: 'Product Title',
    field: 'component',
  },
  // packSize: {
  //   name: 'Pack Size',
  //   alignment: 'flex-end',
  //   sortField: 'packSize',
  // },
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
