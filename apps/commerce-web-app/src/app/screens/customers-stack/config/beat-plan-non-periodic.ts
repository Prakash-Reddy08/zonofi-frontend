import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const beataPlanNonPeriodicConfig: Record<any, ColumnConfig> = {
  teamMembers: {
    name: 'Team Members',
    isComponent: true,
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
