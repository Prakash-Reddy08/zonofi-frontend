import { ColumnConfig, TrackPOColumnKey } from '@zonofi/shared';

export const trackPOConfig: Record<TrackPOColumnKey, ColumnConfig> = {
  poNo: { name: 'PO Number', field: 'number' },
  date: {
    name: 'Order Date',
    field: 'uploadedDate',
    sortField: 'orderDate',
  },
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
    field: 'invoice.totalQty',
    sortField: 'invoicedQty',
  },
  invoicedAmt: {
    name: 'Invoiced Amt',
    field: 'invoice.totalWithTax',
    sortField: 'invoicedAmount',
  },
  DynamicColumn: {
    name: 'Dynamic Column',
    field: 'invoice.totalWithTax',
    sortField: 'invoicedAmount',
    isAdditional: true,
  },
  download: { name: 'Action', field: '', isActionable: true },
};
