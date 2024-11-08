import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const customersList: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
  },
  customerCode: {
    name: 'Customer Code',
  },
  customerName: {
    name: 'Customer Name',
    field: 'component',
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
};
