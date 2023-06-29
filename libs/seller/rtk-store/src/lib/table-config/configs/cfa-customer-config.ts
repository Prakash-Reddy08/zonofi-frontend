import {  CfaCustomersColumnKey, ColumnConfig } from '@zonofi/shared';

export const cfaCustomerConfig: Record<CfaCustomersColumnKey, ColumnConfig> = {
  customerName: { name: 'Customer Name', field: 'avatarNameStatus' ,isVisible:true},
  status: {
    name: 'Status',
    field: 'customerListStatusTag',
    isVisible:true
  },
  customerCode: { name: 'Customer Code', field: 'customerCode',isVisible:true },
  mobileNumber: {
    name: 'Mobile Number',
    field: 'mobileNumber',
    isVisible:true
  },
  gstNumber: {
    name: 'GST Number',
    field: 'gstNumber',
    isVisible:true
  },
  action: { name: '', field: 'cfaCustomersListOptions' ,isVisible:true},
};
