import { ColumnConfig, CustomersColumnKey } from '../../model';

export const customerConfig: Record<CustomersColumnKey, ColumnConfig> = {
  customerSelection: {
    name: 'Firm Name',
    field: 'checkboxText',
    isCheckboxField: false,
  },
  customerName: {
    name: 'Customer Name',
    field: 'avatarNameStatus',
  },
  status: {
    name: 'Status',
    field: 'customerListStatusTag',
  },
  customerCode: { name: 'Customer Code' },
  routes: {
    name: 'Routes',
    field: 'component',
    isComponent: true,
  },
  segments: {
    name: 'Segments',
    field: 'component',
    isComponent: true,
  },
  mobileNumber: {
    name: 'Mobile Number',
  },
  numberOfDivisions: { name: 'No. of divisions', alignment: 'flex-end' },
  // dlNumber: {
  //   name: 'DL Number',
  // },
  // gstNumber: {
  //   name: 'GST Number',
  // },
  // groups: {
  //   name: 'Groups',
  //   field: 'customerGroups',
  // },
  teamMember: {
    name: 'Team Member',
    field: 'addAction',
  },
  action: {
    name: '',
    field: 'customerListActions',
    alignment: 'flex-end',
    permissions: ['order_write'],
  },
};
