import { ColumnConfig, ZoeyPOListColumnKey } from '@zonofi/shared';

export const zoeyPOListConfig: Record<ZoeyPOListColumnKey, ColumnConfig> = {
  poNo: {
    name: 'PO Number',
  },
  orderDate: {
    name: 'Order Date',
    field: 'orderDate',
    sortField: 'orderDate',
  },
  status: {
    name: 'Status',
  },
  skuCount: {
    name: 'SKU Count',
    field: 'skuCount',
    sortField: 'skuCount',
    alignment: 'flex-end',
  },
  orderedValue: {
    name: 'Order Value',
    field: 'orderedValue',
    sortField: 'orderedAmount',
    alignment: 'flex-end',
  },
};
