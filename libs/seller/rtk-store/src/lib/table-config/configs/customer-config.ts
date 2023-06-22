import {  ColumnConfig, CustomersColumnKey } from '@zonofi/shared';

export const customerConfig: Record<CustomersColumnKey, ColumnConfig> = {
  customerName: { name: 'Customer Name', field: 'companyName' },
  status: {
    name: 'Status',
    field: 'isActive',
  },
  customerCode: { name: 'Customer Code', field: 'distributorCode' },
  mobileNumber: {
    name: 'Mobile Number',
    field: 'phone',
  },
  numberOfDivisions: { name: 'No. of divisions', field: 'divisionCount' },
  dlNumber: {
    name: 'DL Number',
    field: 'dlNumber',
  },
  gstNumber: {
    name: 'GST Number',
    field: 'gstin',
  },
  groups: {
    name: 'Groups',
    field: 'customerGroups',
  },
  action: { name: 'Action', field: '' },
};
