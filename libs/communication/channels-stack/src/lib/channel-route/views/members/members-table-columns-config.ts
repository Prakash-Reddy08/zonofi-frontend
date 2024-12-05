import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const columnConfig: Record<any, ColumnConfig> = {
  customerName: {
    name: 'Customer Name',
    isCheckboxField: true,
    alignment: 'flex-start',
    field: 'avatarNameStatus',
  },
  location: {
    name: 'Location',
  },
  action: {
    name: 'Actions',
    field: 'addAction',
  },
};
