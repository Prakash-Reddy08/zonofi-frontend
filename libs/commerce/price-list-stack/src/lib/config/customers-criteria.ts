import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const customersCriteria: Record<any, ColumnConfig> = {
  firmName: {
    name: 'Customers',
    isCheckboxField: true,
    field: 'checkboxNavigate',
  },
  customerCode: {
    name: 'Customer Code',
  },
  action: {
    name: '',
    isComponent: true,
    alignment: 'flex-end',
  },
};
