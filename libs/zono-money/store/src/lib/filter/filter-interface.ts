export enum SortDirection {
  Ascending = 'ASC',
  Descending = 'DESC',
}

export enum FilterRoute {
  Order = 'Order',
  Product = 'Product',
}

export enum SortOptionKey {
  Date = 'By Date',
  OrderAmount = 'By Order Amount',
  OrderSavings = 'By Order Savings',
  Price = 'By Price',
}

export enum ListFilterKey {
  Cfa = 'CFAs',
  OrderTags = 'Order Tags',
  Schemes = 'Schemes',
}

export enum DateRangeKeys {
  Today = 'Today',
  Yesterday = 'Yesterday',
  ThisWeek = 'This Week',
  LastWeek = 'Last Week',
  ThisMonth = 'This Month',
  Last3Months = 'Last 3 Months',
}

export interface SortOption {
  field: string;
  display: Record<SortDirection, string>;
  isDefault?: SortDirection;
  selected: SortDirection | false;
}

export interface FilterValue {
  id: string;
  label: string;
  isDefault?: boolean;
  selected: boolean;
}

export type SortOptionsMap = {
  [key: string]: SortOption;
};

export interface ListFilterOption {
  multiSelect: boolean;
  values: FilterValue[];
}

export type ListFiltersMap = {
  [key in ListFilterKey]: ListFilterOption;
};

export interface DateRangeItem {
  startDate: Date;
  endDate: Date;
}

export interface DateRangeFilter extends DateRangeItem {
  defaultRange?: DateRangeItem;
}

export interface FiltersPayload {
  sortOptions?: SortOptionsMap;
  listFilter?: Partial<ListFiltersMap>;
  dateRange?: DateRangeFilter;
}

export type RouteFilterState = {
  [key in FilterRoute]?: {
    loading: boolean;
    filters: FiltersPayload;
  };
};

export interface AppliedDateRange extends DateRangeItem {
  isDefault: boolean;
}

export interface AppliedFilters {
  sortOptions?: {
    field: string;
    direction: SortDirection;
  };
  listFilter?: Partial<Record<ListFilterKey, string[]>>;
  dateRange?: AppliedDateRange;
}

export type AppliedFilterState = {
  [key in FilterRoute]?: AppliedFilters;
};
