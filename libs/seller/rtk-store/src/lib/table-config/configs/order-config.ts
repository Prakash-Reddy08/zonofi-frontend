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
  skuCount: { name: 'SKU Count', field: 'skuCount', sortField: 'skuCount' },
  orderedValue: {
    name: 'Order Value',
    field: 'totalWithTax',
    sortField: 'orderedAmount',
  },
  orderSaving: {
    name: 'Order Saving',
    field: 'discount',
    sortField: 'orderSavings',
  },
  invoicedQty: {
    name: 'Invoiced Qty',
    field: 'invoiceQty',
    sortField: 'invoicedQty',
  },
  invoicedAmt: {
    name: 'Invoiced Amt',
    field: 'invoiceAmt',
    sortField: 'invoicedAmount',
  },
  download: { name: '', field: 'download', isActionable: true },
};
