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
  cfaCode: { name: 'Cfa Code', field: 'component' },
  mobileNumber: { name: 'Mobile Number', field: 'component' },
  emailId: {
    name: 'Email ID',
    field: 'component',
  },
  postalCode: {
    name: 'Pin Code',
    field: 'component',
  },
  stateCode: {
    name: 'State',
    field: 'component',
  },
  countryCode: {
    name: 'Country',
    field: 'component',
  },
  cityName: {
    name: 'City',
    field: 'component',
  },
  actions: {
    name: '',
    field: 'component',
  },
};
