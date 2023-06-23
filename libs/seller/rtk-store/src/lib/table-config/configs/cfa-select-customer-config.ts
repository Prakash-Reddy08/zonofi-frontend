import {  CfaSelectCustomerColumnKey, ColumnConfig } from '@zonofi/shared';

export const cfaSelectCustomerConfig: Record<CfaSelectCustomerColumnKey, ColumnConfig> = {
  customerName: { name: 'Customer Name', field: 'avatarNameStatus' },
  status: {
    name: 'Status',
    field: 'customerListStatusTag',
  },
  customerCode: { name: 'Customer Code', field: 'customerCode' },
  mobileNumber: {
    name: 'Mobile Number',
    field: 'mobileNumber',
  },
  gstNumber: {
    name: 'GST Number',
    field: 'gstNumber',
  },
  placeOrder: {name: '', field: 'textWithImage'}
};
