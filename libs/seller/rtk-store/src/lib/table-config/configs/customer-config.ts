import {  ColumnConfig, CustomersColumnKey } from '@zonofi/shared';

export const customerConfig: Record<CustomersColumnKey, ColumnConfig> = {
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
  numberOfDivisions: { name: 'No. of divisions', field: 'numberOfDivisions', alignment: 'flex-end' ,isVisible:true},
  dlNumber: {
    name: 'DL Number',
    field: 'dlNumber',
    isVisible:true
  },
  gstNumber: {
    name: 'GST Number',
    field: 'gstNumber',
    isVisible:true
  },
  groups: {
    name: 'Groups',
    field: 'customerGroups',
    isVisible:true
  },
  action: { name: '', field: 'customerListActions' ,isVisible:true},
};
