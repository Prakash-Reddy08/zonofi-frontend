import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const campaignConfig: Record<any, ColumnConfig> = {
  image: {
    name: 'image',
    field: 'component',
  },
  name: {
    name: 'Campaign Name',
    field: 'component',
  },
  target: {
    name: 'Target',
  },
  sent: {
    name: 'Sent',
  },
  impressions: {
    name: 'Impressions',
  },
  engaged: {
    name: 'Engaged',
  },
  ordered: {
    name: 'Ordered',
  },
  roi: {
    name: 'ROI',
  },
  status: {
    name: 'Status',
  },
  actions: {
    name: 'Actions',
    alignment : 'flex-end',
  },
};
