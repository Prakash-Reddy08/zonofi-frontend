import { CartColumnKey, ColumnConfig, colors } from '@zonofi/shared';

export const cartConfig: Record<CartColumnKey, ColumnConfig> = {
  skuCode: {
    name: 'SKU Code',
    field: 'textWithImage',
    isHyperlink: true,
  },
  productTitle: {
    name: 'Product Title',
  },
  division: { name: 'Division' },
  pts: { name: 'PTS' },
  tax: { name: 'Tax (GST)' },
  savings: {
    name: 'Scheme Savings',
    color: colors.middleGreen.color,
  },
  total: { name: 'Total' },
  moq: {
    name: 'MOQ',
    headerExtra: {
      type: 'info',
      title: 'MOQ INFO',
      details:
        'When any scheme is applied MOQ displays scheme related values.\n  Incase if any scheme isn’t applicable product MOQ will be displayed',
    },
  },
  action: { 
    name: 'Ordered Qty'
  },
};
