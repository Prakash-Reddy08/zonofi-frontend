import { ColumnConfig, PriceListColumnKey } from '../model';

export const PriceListConfig: Record<PriceListColumnKey, ColumnConfig> = {
  code: {
    name: 'Code',
    field: 'NavigateLink',
  },
  name: {
    name: 'Name',
    field: 'NavigateLink',
  },
  createdOn: {
    name: 'Created On',
  },
  criteria: {
    name: 'Criteria',
  },
  numProducts: {
    name: 'No.Of Products',
  },
  status: {
    name: 'Status',
  },
  filterby: {
    name: 'Filter By',
    isVisible: false,
    field: 'component',
  },
  cfa: {
    name: "CFA's",
    isVisible: true,
  },
  customer: {
    name: 'Customers',
    isVisible: true,
  },
  segment: {
    name: 'Segments',
  },
  options: {
    name: '',
    field: 'component',
  },
};
