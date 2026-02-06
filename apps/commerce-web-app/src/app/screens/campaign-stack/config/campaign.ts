import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const campaignConfig: Record<any, ColumnConfig> = {
  name: {
    name: 'Campaign Name',
    field: 'component',
  },
  type: {
    name: 'Audience Type',
  },
  // assignedBot: {
  //   name: 'Assigned Bot',
  //   isComponent: true,
  // },
  target: {
    name: 'Target',
    alignment: 'flex-end',
  },
  sent: {
    name: 'Sent',
    alignment: 'flex-end',
  },
  impressions: {
    name: 'Impressions',
    alignment: 'flex-end',
  },
  engaged: {
    name: 'Engaged',
    alignment: 'flex-end',
  },
  ordered: {
    name: 'Ordered',
    alignment: 'flex-end',
  },

  status: {
    name: 'Status',
    alignment: 'flex-end',
  },
  actions: {
    name: 'Actions',
    alignment: 'flex-end',
  },
};
