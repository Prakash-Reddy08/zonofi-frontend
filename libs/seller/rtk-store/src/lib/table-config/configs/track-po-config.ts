import { ColumnConfig, TrackPOColumnKey } from '@zonofi/shared';

export const trackPOConfig: Record<TrackPOColumnKey, ColumnConfig> = {
  poNo: {
    name: 'PO Number',
    field: 'textWithImage',
    isHyperlink: true,
    isVisible: true,
  },
  date: {
    name: 'Order Date',
    field: 'orderDate',
    sortField: 'orderDate',
    isVisible: true,
  },
  skuCount: {
    name: 'SKU Count',
    field: 'skuCount',
    sortField: 'skuCount',
    alignment: 'flex-end',
    isVisible: true,
  },
  orderedValue: {
    name: 'Order Value',
    field: 'totalWithTax',
    sortField: 'orderedAmount',
    alignment: 'flex-end',

    isVisible: true,
  },
  orderSaving: {
    name: 'Order Saving',
    field: 'discount',
    sortField: 'orderSavings',
    alignment: 'flex-end',

    isVisible: true,
  },
  invoicedQty: {
    name: 'Invoiced Qty',
    field: 'invoice.totalQty',
    sortField: 'invoicedQty',
    alignment: 'flex-end',

    isVisible: true,
  },
  invoicedAmt: {
    name: 'Invoiced Amt',
    field: 'invoice.totalWithTax',
    sortField: 'invoicedAmount',
    alignment: 'flex-end',

    isVisible: true,
  },
  download: { name: '', field: '', isActionable: true, isVisible: true },
  invoicedItems: {
    name: 'Invoiced Items',
    isVisible: false,
    isAdditional: true,
    field: 'invoicedItems',
  },
  invoicedValue: {
    name: 'Invoiced Value',
    isVisible: false,
    isAdditional: true,
    field: 'invoicedValue',
  },
};
