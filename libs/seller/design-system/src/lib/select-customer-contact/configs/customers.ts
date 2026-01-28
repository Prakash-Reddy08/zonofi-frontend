import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const customersList: Record<any, ColumnConfig> = {
  firmName: {
    name: 'Firm Name',
    isCheckboxField: false,
    field: 'checkboxText',
  },
  status: {
    name: 'Status',
    field: 'component',
  },
  city: {
    name: 'City',
  },
  pincode: {
    name: 'Pincode',
  },
};
