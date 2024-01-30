import { ColumnConfig, HeadDivisionColumnKey } from '@zonofi/shared';

export const headDivisionConfig: Record<HeadDivisionColumnKey, ColumnConfig> = {
  name: {
    name: 'Division Name',
  },
  code: {
    name: 'Division Code',
  },
  action: {
    name: '',
    field: 'component',
  },
};
