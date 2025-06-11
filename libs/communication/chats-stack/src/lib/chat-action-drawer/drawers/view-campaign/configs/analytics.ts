import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const analytics: Record<any, ColumnConfig> = {
  sent: {
    name: 'Sent',
    isComponent: true,
  },
  impressions: {
    name: 'Impressions',
    isComponent: true,
  },
  Engaged: {
    name: 'Engaged',
    isComponent: true,
  },
  ordered: {
    name: 'Ordered',
    isComponent: true,
  },
};
