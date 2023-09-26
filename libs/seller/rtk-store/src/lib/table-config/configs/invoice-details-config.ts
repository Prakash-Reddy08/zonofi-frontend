import { ColumnConfig, InvoiceDetailsColumnKey } from '@zonofi/shared';


export const invoiceDetailsConfig: Record<InvoiceDetailsColumnKey, ColumnConfig> = {
  skuCode: {
    name: 'SKU Code',
    isHyperlink: true
  },
  productTitle: {
    name: 'Product Title',
    isComponent: true
  },
  batchAndExpiryDate: {
    name: 'Batch / Expiry Date',
  },
  pts: {
    name: 'PTS',
    sortField: 'pts',
    alignment: 'flex-end',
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
  schemeSavings: {
    name: 'Scheme Savings',
    sortField: 'schemeSavings',
    alignment: 'flex-end',
  },
  taxAmount: {
    name: 'Tax Amt.',
    sortField: 'taxAmt',
    alignment: 'flex-end',
  },
  invoicedAmount: {
    name: 'Invoiced Amt.',
    isComponent: true,
    sortField: 'invoicedAmt',
    alignment: 'flex-end',
  },
  orderId: {
    name: 'Order Id',
    isAdditional: true,
    isVisible: false,
  },
  poNo: {
    name: 'PO No.',
    isAdditional: true,
    isVisible: false,
  },
  coNo: {
    name: 'CO No.',
    isAdditional: true,
    isVisible: false,
    
  },
  mrp: {
    name: 'MRP',
    sortField: 'mrp',
    alignment: 'flex-end',
    isAdditional: true,
    isVisible: false,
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

};
