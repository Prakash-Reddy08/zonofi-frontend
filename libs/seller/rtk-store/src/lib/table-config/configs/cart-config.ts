import { CartColumnKey, ColumnConfig } from '../../helpers';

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
    color: '#4F9E52',
  },
  total: { name: 'Total' },
  moq: { name: 'MOQ' },
  action: {
    name: 'Ordered Qty',
  },
};
