import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const cfaCriteria: Record<any, ColumnConfig> = {
  cfaName: {
    name: 'CFA Name & Code (12)',
    isCheckboxField: true,
    field: 'checkboxText',
  },
  mobileNo: {
    name: 'Mobile No',
  },
  cityAndState: {
    name: 'City & State',
  },
  pincode: {
    name: 'Pincode',
  },
  action: {
    name: '',
    isComponent: true,
    alignment: 'flex-end',
  },
};
