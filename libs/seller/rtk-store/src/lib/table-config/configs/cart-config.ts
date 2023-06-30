import { CartColumnKey, ColumnConfig, colors } from '@zonofi/shared';

export const cartConfig: Record<CartColumnKey, ColumnConfig> = {
  skuCode: { name: 'SKU Code', field: 'productSku' },
  productTitle: { name: 'Product Title', field: 'productTitle' },
  division: { name: 'Division', field: 'divisionName' },
  pts: { name: 'PTS', field: 'unitPrice' },
  tax: { name: 'Tax (GST)', field: 'tax' },
  savings: {
    name: 'Scheme Savings',
    field: 'savings',
    color: colors.middleGreen.color,
  },
  total: { name: 'Total', field: 'totalPrice' },
  moq: { name: 'MOQ', field: 'productMOQ' },
  action: { name: 'Ordered Qty', field: 'action' },
};
