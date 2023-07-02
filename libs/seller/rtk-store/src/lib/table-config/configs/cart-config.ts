import { CartColumnKey, ColumnConfig, colors } from '@zonofi/shared';

export const cartConfig: Record<CartColumnKey, ColumnConfig> = {
  skuCode: {
    name: 'SKU Code',
    field: 'productSku',
    isVisible: true,
    isHyperlink: true,
  },
  productTitle: {
    name: 'Product Title',
    field: 'productTitle',
    isVisible: true,
  },
  division: { name: 'Division', field: 'divisionName', isVisible: true },
  pts: { name: 'PTS', field: 'unitPrice', isVisible: true },
  tax: { name: 'Tax (GST)', field: 'tax', isVisible: true },
  savings: {
    name: 'Scheme Savings',
    field: 'savings',
    color: colors.middleGreen.color,
    isVisible: true,
  },
  total: { name: 'Total', field: 'totalPrice', isVisible: true },
  moq: {
    name: 'MOQ',
    field: 'productMOQ',
    isVisible: true,
    headerExtra: {
      type: 'info',
      title: 'MOQ INFO',
      details:
        'When any scheme is applied MOQ displays scheme related values.\n  Incase if any scheme isn’t applicable product MOQ will be displayed',
    },
  },
  action: { name: 'Ordered Qty', field: 'action', isVisible: true },
};
