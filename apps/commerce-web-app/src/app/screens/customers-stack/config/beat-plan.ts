import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const beataPlanConfig: Record<any, ColumnConfig> = {
  teamMembers: {
    name: 'Team Members',
    isComponent: true,
  },
  frequency: { name: 'Frequency' },
  dateRange: {
    name: 'Date Range',
  },
  routes: {
    name: 'Routes',
  },
  customers: {
    name: 'Customers',
  },
  actions: {
    name: 'Actions',
    alignment: 'flex-end',
  },
};
