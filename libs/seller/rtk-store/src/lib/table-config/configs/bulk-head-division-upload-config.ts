import { BulkHeadDivisionColumnKey, ColumnConfig } from '@zonofi/shared';

export const bulkHeadDivisionUploadConfig: Record<
  BulkHeadDivisionColumnKey,
  ColumnConfig
> = {
  headerDivisionName: { name: 'Header Division Name' },
  code: { name: 'Code' },
  actions: { name: '', field: 'component' },
};
