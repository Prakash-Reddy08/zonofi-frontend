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
  gstNumber: {
    name: 'GST Number',
    field: 'gstNumber',
  },
  action: { name: '', field: 'cfaCustomersListOptions' },
};
