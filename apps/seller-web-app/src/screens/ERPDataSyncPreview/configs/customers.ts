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
    isComponent: true,
  },
  customerId: {
    name: 'Customer ID',
    field: 'multiLine2',
  },
  phone: {
    name: 'Phone Number',
    field: 'multiLine2',
  },
  name: {
    name: 'Contact Name',
    field: 'multiLine2',
  },
  gst: {
    name: 'GST Number',
    field: 'multiLine2',
  },
  mappingStatus: {
    name: 'Mapping Status',
    isComponent: true,
  },
};
