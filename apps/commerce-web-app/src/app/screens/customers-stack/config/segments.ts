import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const segmentsConfig: Record<any, ColumnConfig> = {
  
  sNo: {
    name: 'S.no',
  },
  segmentName: {
    name: 'Name',
  },
  description: {
   name: 'Description',
  },
  totalCustomers: {
    name: 'Total Customers',
  },
  createdOn: {
    name: 'Created On',
  },
  action: {
    name: '',
    isComponent: true,
    alignment: 'flex-end',
  },
};
