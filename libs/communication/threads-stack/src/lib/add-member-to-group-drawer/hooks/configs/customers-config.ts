import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const customerConfig: Record<any, ColumnConfig> = {
  customerName: {
    name: 'Customer',
    isComponent: true,
    isCheckboxField: true,
    field: 'checkboxText',
  },
  // address: {
  //   name: 'Address',
  //   isComponent: true,
  // },
};
