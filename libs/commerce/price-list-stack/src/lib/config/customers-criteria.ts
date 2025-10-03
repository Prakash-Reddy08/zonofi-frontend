import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const customersCriteria: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
    isCheckboxField: true,
    field: 'checkboxNavigate',
  },
  address: {
    name: 'Address',
  },
  action: {
    name: '',
    isComponent: true,
  },
};
