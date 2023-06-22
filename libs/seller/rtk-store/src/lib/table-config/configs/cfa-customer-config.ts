import {  CfaCustomersColumnKey, ColumnConfig } from '@zonofi/shared';

export const cfaCustomerConfig: Record<CfaCustomersColumnKey, ColumnConfig> = {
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
  numberOfDivisions: { name: 'No. of divisions', field: 'numberOfDivisions', alignment: 'flex-end' },
  dlNumber: {
    name: 'DL Number',
    field: 'dlNumber',
  },
  gstNumber: {
    name: 'GST Number',
    field: 'gstNumber',
  },
  groups: {
    name: 'Groups',
    field: 'customerGroups',
  },
  action: { name: '', field: 'placeOrder' },
};
