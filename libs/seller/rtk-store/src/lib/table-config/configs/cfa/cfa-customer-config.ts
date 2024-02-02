import {
  CfaCustomersColumnKey,
  ColumnConfig,
  CUSTOMER_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';

export const cfaCustomerConfig: Record<CfaCustomersColumnKey, ColumnConfig> = {
  customerName: { name: 'Customer Name', field: 'avatarNameStatus' },
  status: {
    name: 'Status',
    field: 'customerListStatusTag',
  },
  customerCode: { name: 'Customer Code' },
  mobileNumber: {
    name: 'Mobile Number',
    field: 'mobileNumber',
  },
  gstNumber: {
    name: 'GST Number',
    field: 'gstNumber',
    isVisible: true,
  },
  inCart: {
    name: 'In Cart',
    field: 'textWithImage',
    isVisible: true,
  },
  cfaAction: {
    name: '',
    field: 'cfaCustomersListOptions',
    alignment: 'flex-end',
    permissions: [
      ...CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_ORDER.permissions,
      ...CUSTOMER_COMMERCE_APP_ROUTES.UPLOAD_ORDER.permissions,
    ],
  },
};
