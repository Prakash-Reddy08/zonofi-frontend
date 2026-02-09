import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const scheduleLevelCustomers: Record<any, ColumnConfig> = {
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
  sendAt: {
    name: 'Send At',
    isComponent: true,
  },
  action: {
    name: '',
    alignment: 'flex-end',
    isComponent: true,
  },
};
