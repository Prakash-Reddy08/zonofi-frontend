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
  invoiceQty: { name: 'Invoice Qty', field: 'invoice.totalQty' },
  invoiceAmt: {
    name: 'Invoice Amt',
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
