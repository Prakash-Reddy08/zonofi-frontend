import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const ERPDataSyncCfasConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
  },
  updateData: {
    name: 'Update Data',
    field: 'component',
  },
  cfaName: {
    name: 'Cfa Name',
  },
  cfaCode: {
    name: 'Code',
  },
  mobileNumber: {
    name: 'Mobile Number',
  },
  email: {
    name: 'Email',
  },
  pinCode: {
    name: 'Pin code',
  },
  //   customers: {
  //     name: 'Customers',
  //     isComponent: true,
  //   },
  city: {
    name: 'City',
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
