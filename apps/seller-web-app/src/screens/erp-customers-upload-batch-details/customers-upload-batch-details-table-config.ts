import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const ERPDataSyncCustomerConfig: Record<any, ColumnConfig> = {
  update: {
    name: 'Update',
    isVisible: false,
    isCheckboxField: true,
  },
  sNo: {
    name: 'S.No.',
  },
  firmName: {
    name: 'Firm Name',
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
