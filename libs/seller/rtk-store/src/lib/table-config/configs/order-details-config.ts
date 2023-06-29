import { ColumnConfig, OrderDetailsColumnKey } from '@zonofi/shared';

export const orderDetailsConfig: Record<OrderDetailsColumnKey, ColumnConfig> = {
  skuCode: { name: 'SKU Code', field: 'productVariant.sku',isVisible:true },
  productTitle: {
    name: 'Product Title',
    field: 'productVariant.translations[0].name',
    isVisible:true
  },
  pts: { name: 'PTS', field: 'proratedUnitPriceWithTax' ,isVisible:true},
  orderedQty: { name: 'Ordered Qty', field: 'quantity' ,isVisible:true},
  orderedAmt: { name: 'Ordered Amt', field: 'proratedLinePriceWithTax' ,isVisible:true},
  offerFree: { name: 'Offer/Free', field: '' ,isVisible:true},
  invoicedItems: { name: 'Invoiced Items', field: 'invoice.totalQty',isVisible:true },
  invoicedAmt: { name: 'Invoiced Amt', field: 'invoice?.totalAmount' ,isVisible:true},
};
