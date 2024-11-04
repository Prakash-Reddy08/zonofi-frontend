import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const ERPDataSyncColumnMappingConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No.',
  },
  masterColumns: {
    name: 'Master data columns',
    field: 'component',
  },
  fileColumns: {
    name: 'Uploaded file columns',
    field: 'component',
  },
};
