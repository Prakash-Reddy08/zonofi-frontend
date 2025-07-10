import {
  FilterRoute,
  SortDirection,
  SortOptionsMap,
} from '@zonofi/zono-money-store';

export const SORT_FILTERS: Record<FilterRoute, SortOptionsMap> = {
  [FilterRoute.Order]: {
    'By Date': {
      field: 'orderPlacedAt',
      display: {
        [SortDirection.Ascending]: 'Oldest to Newest',
        [SortDirection.Descending]: 'Newest to Oldest',
      },
      isDefault: SortDirection.Descending,
      selected: SortDirection.Descending,
    },
    'By Order Amount': {
      field: 'orderedAmount',
      display: {
        [SortDirection.Ascending]: 'Low to High',
        [SortDirection.Descending]: 'High to Low',
      },
      selected: false,
    },
    'By Order Savings': {
      field: 'orderSavings',
      display: {
        [SortDirection.Ascending]: 'Low to High',
        [SortDirection.Descending]: 'High to Low',
      },
      selected: false,
    },
  },
};
