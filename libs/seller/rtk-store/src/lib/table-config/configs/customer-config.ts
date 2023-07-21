import { ColumnConfig, CustomersColumnKey } from '@zonofi/shared';

export const customerConfig: Record<CustomersColumnKey, ColumnConfig> = {
  customerName: { name: 'Customer Name', field: 'avatarNameStatus' },
  status: {
    name: 'Status',
    field: 'customerListStatusTag',
  },
  customerCode: { name: 'Customer Code' },
  mobileNumber: {
    name: 'Mobile Number',
  },
  numberOfDivisions: { name: 'No. of divisions', alignment: 'flex-end' },
  dlNumber: {
    name: 'DL Number',
  },
  gstNumber: {
    name: 'GST Number',
  },
  groups: {
    name: 'Groups',
    field: 'customerGroups',
  },
  action: { name: '', field: 'customerListActions' },
};
