import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const customerConfig: Record<any, ColumnConfig> = {
  customer: {
    name: 'Customer',
    isComponent: true,
    isCheckboxField: true,
    field: 'checkboxText',
  },
  customerCode: {
    name: 'Customer Code',
  },
  mobileNumber: {
    name: 'Mobile Number',
  },
};
