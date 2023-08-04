import { CartColumnKey, ColumnConfig, colors } from '@zonofi/shared';

export const cartConfig: Record<CartColumnKey, ColumnConfig> = {
  skuCode: {
    name: 'SKU Code',
    field: 'textWithImage',
    isHyperlink: true,
  },
  productTitle: {
    name: 'Product Title',
    field: 'multiLine',
  },
  division: { name: 'Division' },
  pts: { name: 'PTS' },
  tax: { name: 'Tax (GST)' },
  savings: {
    name: 'Scheme Savings',
    color: colors.middleGreen.color,
  },
  total: { name: 'Total' },
  moq: { name: 'MOQ' },
  action: {
    name: 'Ordered Qty',
    field: 'component',
  },
};
