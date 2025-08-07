import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const segmentsList: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
    isCheckboxField: true,
    field: 'checkboxNavigate',
  },
  addedDate: {
    name: 'Added Date',
  },
  name: {
    name: 'Segment Name',
  },
  actions: {
    name: 'Actions',
    isComponent: true,
    alignment: 'flex-end',
  },
};
