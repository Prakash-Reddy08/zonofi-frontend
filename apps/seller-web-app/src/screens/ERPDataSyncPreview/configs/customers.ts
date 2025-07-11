import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const ERPDataSyncCustomersConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No.',
  },
  updateData: {
    name: 'Update Data',
  },
  firmName: {
    name: 'Firm Name',
    field: 'component',
    headerExtra: {
      type: 'info',
      details: '',
      title: 'Firm Name',
    },
  },
  customerId: {
    name: 'Customer ID',
    field: 'component',
  },
  phone: {
    name: 'Phone Number',
    field: 'component',
  },
  name: {
    name: 'Contact Name',
    field: 'component',
  },
  gst: {
    name: 'GST Number',
    field: 'component',
  },
  priceList: {
    name: 'Price List',
  },
  mappingStatus: {
    name: 'Mapping Status',
  },
  reason: {
    name: 'Reason',
    field: 'component',
  },
  taskStatus: {
    name: 'Task Status',
  },
};
