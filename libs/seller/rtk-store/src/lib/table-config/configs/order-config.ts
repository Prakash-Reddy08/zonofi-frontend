import { ColumnConfig, OrdersColumnKey } from '@zonofi/shared';

export const orderConfig: Record<OrdersColumnKey, ColumnConfig> = {
  orderNo: { name: 'Order No.', field: 'textWithImage', isHyperlink: true },
  poNo: { name: 'PO Number', field: 'poNo' },
  orderDate: {
    name: 'Order Date',
    field: 'orderDate',
    sortField: 'orderDate',
  },
  status: { name: 'Status', field: 'status' },
  coNo: { name: 'CO No.', field: 'coNo' },
  skuCount: {
    name: 'SKU Count',
    field: 'skuCount',
    sortField: 'skuCount',
    alignment: 'flex-end',
  },
  orderedValue: {
    name: 'Ordered Amt',
    field: 'totalWithTax',
    sortField: 'orderedAmount',
    alignment: 'flex-end',
  },
  orderSaving: {
    name: 'Order Saving',
    field: 'discount',
    sortField: 'orderSavings',
    alignment: 'flex-end',
  },
  invoicedQty: {
    name: 'Invoiced Qty',
    field: 'invoiceQty',
    sortField: 'invoicedQty',
    alignment: 'flex-end',
  },
  invoicedAmt: {
    name: 'Invoiced Amt',
    field: 'invoiceAmt',
    sortField: 'invoicedAmount',
    alignment: 'flex-end',
  },
  download: { name: '', field: 'download', isActionable: true },
};
