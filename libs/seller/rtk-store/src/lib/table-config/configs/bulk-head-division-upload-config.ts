import { BulkHeadDivisionColumnKey, ColumnConfig } from '@zonofi/shared';

export const bulkHeadDivisionUploadConfig: Record<
  BulkHeadDivisionColumnKey,
  ColumnConfig
> = {
  categoryName: { name: 'Header Division Name' },
  categoryCode: { name: 'Code' },
  actions: { name: '', field: 'component' },
};
