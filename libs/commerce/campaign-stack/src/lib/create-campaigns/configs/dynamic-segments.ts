import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const dynamicSegmentsConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.no',
    isCheckboxField: true,
    field: 'checkboxText',
  },
  segmentName: {
    name: 'Name',
    isComponent: true,
  },
  description: {
    name: 'Description',
    isComponent: true,
  },
  totalCustomers: {
    name: 'Total Customers',
    alignment: 'flex-end',
  },
  createdOn: {
    name: 'Created On',
  },
  updatedOn: {
    name: 'Updated On',
  },
  refreshedOn: {
    name: 'Refreshed On',
  },
};
