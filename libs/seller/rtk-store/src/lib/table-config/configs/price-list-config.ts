import { ColumnConfig, PriceListColumnKey } from '../model';

export const PriceListConfig: Record<PriceListColumnKey, ColumnConfig> = {
  name: {
    name: 'Name',
    field: 'NavigateLink',
  },
  code: {
    name: 'Code',
  },
  ruleType: {
    name: 'Rule Type',
  },
  status: {
    name: 'Status',
  },
  startDate: {
    name: 'Start Date',
  },
  endDate: {
    name: 'End Date',
  },
};
