import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const customersConfig: Record<any, ColumnConfig> = {
  customerName: {
    name: 'Customer Name',
    isCheckboxField: true,
    field: 'avatarNameStatus',
  },
  location: {
    name: 'Location',
  },
  action: {
    name: 'Actions',
    field: 'component',
  },
};

export const membersConfig: Record<any, ColumnConfig> = {
  name: {
    name: 'Name',
    isCheckboxField: true,
    field: 'avatarNameStatus',
  },
  status: {
    name: 'Status',
  },
  role: {
    name: 'Role in Channel',
    field: 'component',
  },
  action: {
    name: 'Actions',
    field: 'component',
  },
};
