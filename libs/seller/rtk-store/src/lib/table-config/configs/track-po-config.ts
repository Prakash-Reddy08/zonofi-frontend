import { ColumnConfig, TrackPOColumnKey } from '@zonofi/shared';

export const trackPOConfig: Record<TrackPOColumnKey, ColumnConfig> = {
  poNo: { name: 'PO Number', field: 'number' },
  date: {
    name: 'Order Date',
    field: 'uploadedDate',
    sortField: 'orderDate',
    isVisible:true
  },
  skuCount: { name: 'SKU Count', field: 'skuCount', sortField: 'skuCount',isVisible:true },
  orderedValue: {
    name: 'Order Value',
    field: 'totalWithTax',
    sortField: 'orderedAmount',
    isVisible:true
  },
  orderSaving: {
    name: 'Order Saving',
    field: 'discount',
    sortField: 'orderSavings',
    isVisible:true
  },
  invoicedQty: {
    name: 'Invoiced Qty',
    field: 'invoice.totalQty',
    sortField: 'invoicedQty',
    isVisible:true
  },
  invoicedAmt: {
    name: 'Invoiced Amt',
    field: 'invoice.totalWithTax',
    sortField: 'invoicedAmount',
    isVisible:true
  },
  DynamicColumn: {
    name: 'Dynamic Column',
    field: 'invoice.totalWithTax',
    sortField: 'invoicedAmount',
    isAdditional: true,
    isVisible:true
  },
  download: { name: 'Action', field: '', isActionable: true,isVisible:true },
};
