import { ChatActionViewInvoiceColumnKey, ColumnConfig } from '@zonofi/shared';

export const chatActionViewInvoiceConfig: Record<
  ChatActionViewInvoiceColumnKey,
  ColumnConfig
> = {
  skuCode: {
    name: 'SKU Code',
    isHyperlink: true,
  },
  productTitle: {
    name: 'Product Title',
    isComponent: true,
  },
  batchAndExpiryDate: {
    name: 'Batch / Expiry Date',
    isComponent: true,
  },
  pts: {
    name: 'PTS',
    alignment: 'flex-end',
  },
  orderedQuantity: {
    name: 'Ordered Qty',
    alignment: 'flex-end',
  },
  invoicedQuantity: {
    name: 'Invoiced Qty',
    alignment: 'flex-end',
  },
  taxAmount: {
    name: 'Tax Amt.',
    alignment: 'flex-end',
  },
  invoicedAmount: {
    name: 'Invoiced Amt.',
    isComponent: true,
    alignment: 'flex-end',
  },
};
