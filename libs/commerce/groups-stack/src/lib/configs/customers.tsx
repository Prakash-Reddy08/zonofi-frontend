import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const customersConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
    isCheckboxField: true,
    field: 'checkboxNavigate',
  },
  customerName: {
    name: 'Name',
    isComponent: true,
  },
  address: {
    name: 'Address',
    isComponent: true,
  },
  actions: {
    name: 'Actions',
    isComponent: true,
    alignment: 'flex-end',
  },
};
