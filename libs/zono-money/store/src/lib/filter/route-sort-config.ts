import {
  FilterRoute,
  SortDirection,
  SortOptionKey,
  SortOptionsMap,
} from './filter-interface';

const SortDateLabels: Record<SortDirection, string> = {
  ASC: 'Oldest to Newest',
  DESC: 'Newest to Oldest',
};

const SortValueLabels: Record<SortDirection, string> = {
  ASC: 'Low to High',
  DESC: 'High to Low',
};

export const SORT_OPTIONS: Partial<Record<FilterRoute, SortOptionsMap>> = {
  [FilterRoute.Order]: {
    [SortOptionKey.Date]: {
      field: 'orderPlacedAt',
      display: SortDateLabels,
      isDefault: SortDirection.Descending,
      selected: false,
    },
    [SortOptionKey.OrderAmount]: {
      field: 'orderedAmount',
      display: SortValueLabels,
      selected: false,
    },
    [SortOptionKey.OrderSavings]: {
      field: 'orderSavings',
      display: SortValueLabels,
      selected: false,
    },
  },
};
