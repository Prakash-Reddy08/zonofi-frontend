import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const ERPDataSyncProductConfig: Record<any, ColumnConfig> = {
  update: {
    name: 'Update',
    isVisible: false,
    isCheckboxField: true,
  },
  sNo: {
    name: 'S.No',
  },
  productName: {
    name: 'Product Name',
  },
  description: {
    name: 'Description',
  },
  sku: {
    name: 'SKU Code',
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
