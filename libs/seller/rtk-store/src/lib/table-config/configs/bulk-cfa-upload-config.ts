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
  emailId: {
    name: 'Email ID',
  },
  postalCode: {
    name: 'Pin Code',
  },
  stateCode: {
    name: 'State',
  },
  countryCode: {
    name: 'Country',
  },
  cityName: {
    name: 'City',
  },
  actions: {
    name: '',
    field: 'component',
  },
};
