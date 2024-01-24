import {
  ColumnConfig,
  CustomersColumnKey,
  CUSTOMER_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';

export const customerConfig: Record<CustomersColumnKey, ColumnConfig> = {
  customerSelection: {
    name: 'Customer Name',
    field: 'checkboxText',
    isCheckboxField: true,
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
  // teamMember: {
  //   name: 'Team Member',
  //   field: 'addAction'
  // },
  action: {
    name: '',
    field: 'customerListActions',
    alignment: 'flex-end',
    permissions: [
      ...CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_ORDER.permissions,
      ...CUSTOMER_COMMERCE_APP_ROUTES.UPLOAD_ORDER.permissions,
    ],
  },
};
