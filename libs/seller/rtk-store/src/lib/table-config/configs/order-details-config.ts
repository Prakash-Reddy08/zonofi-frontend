import { ColumnConfig, OrderDetailsColumnKey } from '@zonofi/shared';

export const orderDetailsConfig: Record<OrderDetailsColumnKey, ColumnConfig> = {
  skuCode: { name: 'SKU Code', field: 'productVariant.sku' },
  productTitle: {
    name: 'Product Title',
    field: 'productVariant.translations[0].name',
  },
  pts: { name: 'PTS', field: 'proratedUnitPriceWithTax' },
  orderedQty: { name: 'Ordered Qty', field: 'quantity' },
  orderedAmt: { name: 'Ordered Amt', field: 'proratedLinePriceWithTax' },
  offerFree: { name: 'Offer/Free', field: '' },
  invoicedItems: { name: 'Invoiced Items', field: 'invoice.totalQty' },
  invoicedAmt: { name: 'Invoiced Amt', field: 'invoice?.totalAmount' },
};
