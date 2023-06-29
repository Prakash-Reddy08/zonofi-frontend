import {  CfaSelectCustomerColumnKey, ColumnConfig } from '@zonofi/shared';

export const cfaSelectCustomerConfig: Record<CfaSelectCustomerColumnKey, ColumnConfig> = {
  customerName: { name: 'Customer Name', field: 'avatarNameStatus' ,isVisible:true},
  status: {
    name: 'Status',
    field: 'customerListStatusTag',
    isVisible:true
  },
  customerCode: { name: 'Customer Code', field: 'customerCode' ,isVisible:true},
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
  placeOrder: {name: '', field: 'textWithImage',isVisible:true}
};
