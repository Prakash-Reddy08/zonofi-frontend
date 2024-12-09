import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const campaignConfig: Record<any, ColumnConfig> = {
  name: {
    name: 'Campaign Name',
    field: 'component',
  },
  type: {
    name: 'Type',
  },
  view: {
    name: 'View',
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
