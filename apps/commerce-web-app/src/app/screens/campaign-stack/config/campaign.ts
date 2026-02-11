import { ColumnConfig } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';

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
    icon: SHARED_SVGS.RightBlue,
    alignment: 'flex-end',
  },
  impressions: {
    name: 'Impressions',
    icon: SHARED_SVGS.ViewIcon,
    alignment: 'flex-end',
  },
  engaged: {
    name: 'Engaged',
    icon: SHARED_SVGS.Click,
    alignment: 'flex-end',
  },
  ordered: {
    name: 'Ordered',
    icon: SHARED_SVGS.OrderIcon_,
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
