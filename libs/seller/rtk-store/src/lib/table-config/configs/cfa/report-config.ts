import { ColumnConfig, CfaReportsColumnKey } from '../../model';

export const cfaReportsConfig: Record<CfaReportsColumnKey, ColumnConfig> = {
  customerName: {
    name: 'Customer Name',
  },
  tags: {
    name: 'Tags',
  },
  skuCode: {
    name: 'SKU Code',
  },
  productTitle: {
    name: 'Product Title',
    field: 'component',
  },
  orderDate: {
    name: 'Order Date',
    sortField: 'orderDate',
  },
  orderQty: {
    name: ' Ord. Qty',
    sortField: 'ordQty',
    alignment: 'flex-end',
  },
  orderFree: {
    name: 'Offer/Free',
    sortField: 'orderFree',
    alignment: 'flex-end',
  },
  orderAmt: {
    name: 'Ord Amt',
    sortField: 'ordAmt',
    alignment: 'flex-end',
  },
};
