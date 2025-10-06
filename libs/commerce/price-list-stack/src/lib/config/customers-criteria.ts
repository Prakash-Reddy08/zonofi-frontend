import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const customersCriteria: Record<any, ColumnConfig> = {
  firmName: {
    name: 'Customers',
    isCheckboxField: true,
    field: 'checkboxNavigate',
  },
  address: {
    name: 'Address',
  },
  action: {
    name: '',
    isComponent: true,
    alignment: 'flex-end',
  },
};
