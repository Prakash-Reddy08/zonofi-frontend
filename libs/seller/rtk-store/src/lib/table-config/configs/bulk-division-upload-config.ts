import { BulkDivisionColumnkey, ColumnConfig } from '@zonofi/shared';

export const bulkDivisionUploadConfig: Record<
  BulkDivisionColumnkey,
  ColumnConfig
> = {
  divisionName: {
    name: 'Division Name',
  },
  code: { name: 'Code' },
  headerDivision: { name: 'Header Division Code' },
  actions: { name: '', field: 'component' },
};
