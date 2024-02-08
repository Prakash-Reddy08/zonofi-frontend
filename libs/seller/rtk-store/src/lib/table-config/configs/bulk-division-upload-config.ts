import { BulkDivisionColumnkey, ColumnConfig } from '@zonofi/shared';

export const bulkDivisionUploadConfig: Record<
  BulkDivisionColumnkey,
  ColumnConfig
> = {
  divisionName: {
    name: 'Division Name',
  },
  code: { name: 'Code' },
  headerDivision: { name: 'Header Division' },
  actions: { name: '', field: 'component' },
};
