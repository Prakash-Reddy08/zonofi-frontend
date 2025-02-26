import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const wahaConfig: Record<any, ColumnConfig> = {
  accountName: {
    name: 'Account Name',
  },
  mobileNumber: {
    name: 'Mobile Number',
  },
  status: {
    name: 'Status',
    isComponent: true,
  },
  action: {
    name: 'Actions',
    alignment: 'flex-end',
    isComponent: true,
  },
};
