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
  },
  phone: {
    name: 'Phone Number',
  },
  name: {
    name: 'Contact Name',
  },
  gst: {
    name: 'GST Number',
  },
  mappingStatus: {
    name: 'Mapping Status',
    isComponent: true,
  },
};
