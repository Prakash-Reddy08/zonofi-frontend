import {
  BulkCustomersColumnKey,
  ColumnConfig,
  CUSTOMER_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';

export const bulkCustomerUploadConfig: Record<
  BulkCustomersColumnKey,
  ColumnConfig
> = {
  customerName: {
    name: 'Customer Name',
    field: 'avatarNameStatus',
    isHyperlink: false,
  },
  customerCode: { name: 'Customer Code', field: 'component' },
  customerPhone: { name: 'Customer Phone', field: 'component' },
  emailId: {
    name: 'Email ID',
    field: 'component',
  },
  gstNumber: {
    name: 'GST Number',
    field: 'component',
    isVisible: true,
  },
  cstNumber: {
    name: 'CST Number',
    field: 'component',
  },
  dlNumber: {
    name: 'DL Number',
    field: 'component',
  },
  dlExpiry: {
    name: 'DL Expiry',
    field: 'component',
  },
  distributorChannel: {
    name: 'Distributor Channel',
    field: 'component',
  },
  cfa: {
    name: 'CFA',
    field: 'component',
  },
  shippingAddress1: {
    name: 'Shipping Address 1',
    field: 'component',
  },
  shippingAddress2: {
    name: 'Shipping Address 2',
    field: 'component',
  },
  companyName: {
    name: 'Company Name',
    field: 'component',
  },
  physicalAddress1: {
    name: 'Physical Address 1',
    field: 'component',
  },
  physicalAddress2: {
    name: 'Physical Address 2',
    field: 'component',
  },
  postalCode: {
    name: 'Postal Code',
    field: 'component',
  },
  stateCode: {
    name: 'State Code',
    field: 'component',
  },
  countryCode: {
    name: 'Country Code',
    field: 'component',
  },
  cityName: {
    name: 'City Name',
    field: 'component',
  },
  mobileNumber: {
    name: 'Mobile Number',
    field: 'component',
  },
  companyCode: { name: 'Company Code', field: 'component' },
  alternativeMobile: { name: 'Alternative Mobile', field: 'component' },
  actionLocking: {
    name: '',
    field: 'component',
  },
  actionEdit: {
    name: '',
    field: 'component',
  },
};
