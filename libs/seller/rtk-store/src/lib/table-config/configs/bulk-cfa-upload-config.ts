import {
  BulkCfaCoulmnkey,
  ColumnConfig,
  CUSTOMER_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';

export const bulkCfaUploadConfig: Record<BulkCfaCoulmnkey, ColumnConfig> = {
  cfaName: {
    name: 'Cfa Name',
    field: 'avatarNameStatus',
    isHyperlink: false,
  },
  cfaCode: {
    name: 'Cfa Code',
  },
  mobileNumber: {
    name: 'Mobile Number',
  },
  email: {
    name: 'Email ID',
  },
  pinCode: {
    name: 'Pin Code',
  },
  state: {
    name: 'State',
  },
  country: {
    name: 'Country',
  },
  city: {
    name: 'City',
  },
  actions: {
    name: '',
    field: 'component',
  },
};
