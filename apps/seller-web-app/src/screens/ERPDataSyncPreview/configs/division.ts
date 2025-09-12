import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const ERPDataSyncDivisionConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
  },
  updateData: {
    name: 'Update Data',
    field: 'component',
  },
  name: {
    name: 'Name',
  },
  code: {
    name: 'Code',
  },
  headDivisionCode: {
    name: 'Head Division Code',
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
