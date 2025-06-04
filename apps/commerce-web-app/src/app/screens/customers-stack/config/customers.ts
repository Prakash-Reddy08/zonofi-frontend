import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const customersConfig: Record<any, ColumnConfig> = {
  customerName: {
    name: 'Customer Name',
    field: 'avatarNameStatus',
  },
  customerCode: { name: 'Customer Code'},
  routes: {
    name: 'Routes',
    field: 'component',
    isComponent: true,
  },
  segments: {
    name: 'Segments',
    field: 'component',
    isComponent: true,
  },
};
