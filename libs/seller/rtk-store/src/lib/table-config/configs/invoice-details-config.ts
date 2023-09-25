import { ColumnConfig, InvoiceDetailsColumnKey } from '@zonofi/shared';


export const invoiceDetailsConfig: Record<InvoiceDetailsColumnKey, ColumnConfig> = {
  orderNo: {
    name: 'Order No.',
    isHyperlink: true
  },
  poNo: {
    name: 'PO No.',
  },
  skuCode: {
    name: 'SKU Code',
  },
  productTitle: {
    name: 'Product Title',
    isComponent: true
  },
  pts: {
    name: 'PTS',
    sortField: 'pts',
    alignment: 'flex-end',
  },
  mrp: {
    name: 'MRP',
    sortField: 'mrp',
    alignment: 'flex-end',
  },
  batchAndExpiryDate: {
    name: 'Batch / Expiry Date',
  },
  orderedQuantity: {
    name: 'Ordered Qty',
    sortField: 'orderedQty',
    alignment: 'flex-end',
  },
  invoicedQuantity: {
    name: 'Invoiced Qty',
    sortField: 'invoicedQty',
    alignment: 'flex-end',
  },
  invoicedAmount: {
    name: 'Invoiced Amt.',
    isComponent: true,
    sortField: 'invoicedAmt',
    alignment: 'flex-end',
  },
  freeQuantity: {
    name: 'Free Qty',
    sortField: 'freeQty',
    alignment: 'flex-end',
    isAdditional: true,
    isVisible: false,
  },
  bouncedQuantity: {
    name: 'Bounced Qty',
    sortField: 'bouncedQty',
    alignment: 'flex-end',
    isAdditional: true,
    isVisible: false,
  },
  coNo: {
    name: 'CO No.',
    isAdditional: true,
    isVisible: false,
  }
};
