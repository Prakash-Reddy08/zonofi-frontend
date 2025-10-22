import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const customersList: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
    isCheckboxField: true,
    field: 'checkboxNavigate',
  },
  addedDate: {
    name: 'Added Date',
  },
  name: {
    name: 'Customer Name',
  },
  actions: {
    name: 'Actions',
    isComponent: true,
    alignment: 'flex-end',
  },
};
