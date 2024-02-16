import { BulkDivisionColumnkey, ColumnConfig } from '@zonofi/shared';

export const bulkDivisionUploadConfig: Record<
  BulkDivisionColumnkey,
  ColumnConfig
> = {
  subCategoryName: {
    name: 'Division Name',
  },
  subCategoryCode: { name: 'Division Code' },
  categoryName: { name: 'Header Division Code' },
  actions: { name: '', field: 'component' },
};
