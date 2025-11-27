import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const existCustomerConfig: Record<any, ColumnConfig> = {
  customer: {
    name: 'Customer',
    isComponent: true,
  },
  customerCode: {
    name: 'Customer Code',
  },
  mobileNumber: {
    name: 'Mobile Number',
  },
  action: {
    name: 'Actions',
    field: 'component',
  },
};
