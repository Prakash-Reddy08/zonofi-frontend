import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const searchAddCustomersConfig: Record<any, ColumnConfig> = {
  customerName: {
    name: 'Name',
    isCheckboxField: true,
    field: 'checkboxNavigate',
  },
  customerCode: {
    name: 'Customer Code',
    isComponent: true,
  },
  routes: {
    name: 'Route',
    isComponent: true,
  },
  segments: {
    name: 'Segments & Life Cycle',
    isComponent: true,
  },
  groups: {
    name: 'Groups',
    isComponent: true,
  },
  address: {
    name: 'Address',
    isComponent: true,
  },
  actions: {
    name: 'Actions',
    isComponent: true,
    alignment: 'flex-end',
  },
};
