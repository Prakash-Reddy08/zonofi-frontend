import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const existCustomerConfig: Record<any, ColumnConfig> = {
  customer: {
    name: 'Customer',
    isComponent: true,
  },
  mobileNumber: {
    name: 'Mobile Number',
  },
  action: {
    name: 'Actions',
    field: 'component',
  },
};
