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
  customerCode: {
    name: 'Customer Code',
  },
  customerPhone: {
    name: 'Customer Phone',
  },
  emailId: {
    name: 'Email ID',
  },
  gstNumber: {
    name: 'GST Number',
    isVisible: true,
  },
  cstNumber: {
    name: 'CST Number',
  },
  dlNumber: {
    name: 'DL Number',
  },
  dlExpiry: {
    name: 'DL Expiry',
  },
  companyName: {
    name: 'Company Name',
  },
  cfa: {
    name: 'CFA',
  },
  shippingAddress1: {
    name: 'Shipping Address 1',
  },
  shippingAddress2: {
    name: 'Shipping Address 2',
  },
  physicalAddress1: {
    name: 'Physical Address 1',
  },
  physicalAddress2: {
    name: 'Physical Address 2',
  },
  postalCode: {
    name: 'Postal Code',
  },
  stateCode: {
    name: 'State Code',
  },
  countryCode: {
    name: 'Country Code',
  },
  cityName: {
    name: 'City Name',
  },
  actionLocking: {
    name: '',
  },
  actions: {
    name: '',
  },
};
