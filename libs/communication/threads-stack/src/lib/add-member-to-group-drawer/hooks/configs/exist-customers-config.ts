import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const existCustomerConfig: Record<any, ColumnConfig> = {
  customer: {
    name: 'Customer',
    isComponent: true,
  },
  // address: {
  //   name: 'Address',
  //   isComponent: true,
  // },
  action: {
    name: 'Actions',
    field: 'component',
  },
};
