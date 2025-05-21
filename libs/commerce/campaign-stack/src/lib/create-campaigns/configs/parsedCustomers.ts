import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const parsedCustomersList: Record<any, ColumnConfig> = {
  firmName: {
    name: 'Firm Name',
    isCheckboxField: true,
    field: 'checkboxText',
  },
  segments: {
    name: 'Segments',
    isComponent: true,
  },
  routes: {
    name: 'routes',
  },
  action: {
    name: '',
    alignment: 'flex-end',
    isComponent: true,
  },
};
