import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const segmentsConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.no',
  },
  segmentName: {
    name: 'Name',
    isComponent: true,
  },
  description: {
    name: 'Description',
    isComponent: true,
  },
  type: {
    name: 'Type',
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
  action: {
    name: 'Actions',
    isComponent: true,
    alignment: 'flex-end',
  },
};
