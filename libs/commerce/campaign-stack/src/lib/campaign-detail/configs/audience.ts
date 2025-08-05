import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const audienceList: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
    isCheckboxField: true,
    field: 'checkboxNavigate',
  },
  addedDate: {
    name: 'Added Date',
  },
  segmentName: {
    name: 'Segment Name',
  },
  actions: {
    name: 'Actions',
    isComponent: true,
  },
};
