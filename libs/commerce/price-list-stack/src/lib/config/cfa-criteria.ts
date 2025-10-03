import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const cfaCriteria: Record<any, ColumnConfig> = {
  sNo: {
    name: 'CFA Name & Code (12)',
    isCheckboxField: true,
    field: 'checkboxNavigate',
  },
  mobileNo: {
    name: 'Mobile No',
  },
  cityAndSate: {
    name: 'City & Sate',
  },
  pincode: {
    name: 'Pincode',
  },
  action: {
    name: '',
    isComponent: true,
  },
};
