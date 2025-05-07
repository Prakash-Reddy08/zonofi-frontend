import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const parsedCustomersList: Record<any, ColumnConfig> = {
  firmName: {
    name: 'Firm Name',
    isCheckboxField: true,
    field: 'checkboxText',
  },
  segment: {
    name: 'Segments',
    field: 'component',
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
