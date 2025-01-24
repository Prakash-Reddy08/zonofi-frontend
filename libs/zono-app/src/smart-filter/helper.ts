import {
  AppliedFiltersData,
  BooleanFilterInput,
  BooleanFilterKeys,
  DateRangeFilterItem,
  dispatch,
  FiltersData,
  ListFilterInput,
  ListFilterItem,
  ListFilterKeys,
  MobileSiftScreen,
  SectionFilterInput,
  SectionFilterInputItem,
  SectionFilterKeys,
  SortFilterInput,
  TreeFilterInput,
  TreeFilterInputItem,
  TreeFilterKeys,
  TreeInputData,
  updateMobileAppliedFiltersByScreen,
  updateMobileFiltersByScreen,
} from '@zonofi/seller-rtk-store';
import { isEmpty, isUndefined } from 'lodash';
import { FilterSelectionItemOptions } from '../types';
import { SORT_FILTERS } from '../constants';

export const getCleanedFiltersData = (
  filters: FiltersData,
  hideFilters: FilterSelectionItemOptions[]
): FiltersData => {
  const {
    booleanFilter,
    listFilter,
    sectionFilter,
    treeFilter,
    sortFilter,
    dateRange,
  } = filters || {};
  const filteredListFilters = Object.fromEntries(
    Object.entries(listFilter || {}).filter(
      ([key, { value }]) =>
        !hideFilters?.includes(key as FilterSelectionItemOptions) &&
        !isUndefined(value) &&
        !isEmpty(value)
    )
  ) as Partial<ListFilterInput>;
  const filteredSectionFilters = Object.fromEntries(
    Object.entries(sectionFilter || {}).filter(
      ([key, { value }]) =>
        !hideFilters?.includes(key as FilterSelectionItemOptions) &&
        !isUndefined(value) &&
        !isEmpty(value)
    )
  ) as Partial<SectionFilterInput>;
  const filteredTreeFilters = Object.fromEntries(
    Object.entries(treeFilter || {}).filter(
      ([key, { value }]) =>
        !hideFilters?.includes(key as FilterSelectionItemOptions) &&
        !isUndefined(value) &&
        !isEmpty(value)
    )
  ) as Partial<TreeFilterInput>;
  const hasValidDateRange = dateRange
    ? Boolean(hasSelectedDateRange(dateRange))
    : true;

  return {
    booleanFilter,
    listFilter: filteredListFilters,
    sectionFilter: filteredSectionFilters,
    treeFilter: filteredTreeFilters,
    sortFilter,
    dateRange: hasValidDateRange ? dateRange : undefined,
  };
};

export function isBooleanFilterKey(item: string): item is BooleanFilterKeys {
  return Object.values(BooleanFilterKeys).includes(item as BooleanFilterKeys);
}

export function isListFilterKey(item: string): item is ListFilterKeys {
  return Object.values(ListFilterKeys).includes(item as ListFilterKeys);
}

export function isSectionFilterKey(item: string): item is SectionFilterKeys {
  return Object.values(SectionFilterKeys).includes(item as SectionFilterKeys);
}

export function isTreeFilterKey(item: string): item is TreeFilterKeys {
  return Object.values(TreeFilterKeys).includes(item as TreeFilterKeys);
}

export const hasSelectedSort = (sortFilter: SortFilterInput): number => {
  const selectedSort = Object.values(sortFilter).find((x) => x.selected);
  return Number(Boolean(selectedSort));
};

function isValidDate(dateString: Date): boolean {
  const date = new Date(dateString);
  return !isNaN(date.getTime());
}
export const hasSelectedDateRange = (
  dateRange: DateRangeFilterItem
): number => {
  return Number(
    isValidDate(dateRange.startDate) && isValidDate(dateRange.endDate)
  );
};

export const countSelectedBooleanFilter = (
  booleanFilter: Partial<BooleanFilterInput>,
  item: BooleanFilterKeys
): number => {
  const booleanFilterItem = booleanFilter?.[item];
  return Number(booleanFilterItem);
};

export const countSelectedListFilter = (
  listFilter: Partial<ListFilterInput>,
  item: ListFilterKeys
): number => {
  const listFilterItems = listFilter?.[item]?.value || [];
  return listFilterItems.filter((x) => x.selected).length;
};

export const countSelectedSectionFilter = (
  sectionFilter: Partial<SectionFilterInput>,
  item: SectionFilterKeys
): number => {
  const sectionFilterItems = (sectionFilter?.[item]?.value || [])?.flatMap(
    (x) => x.data
  );
  return sectionFilterItems.filter((x) => x.selected).length;
};

const getTreeSelectedItemsCount = (inputData: TreeInputData[]): number => {
  let count = 0;
  inputData.forEach(({ selected, data }) => {
    if (data) {
      count += getTreeSelectedItemsCount(data);
    } else if (selected) {
      count += 1;
    }
  });
  return count;
};

export const countSelectedTreeFilter = (
  treeFilter: Partial<TreeFilterInput>,
  item: TreeFilterKeys
): number => {
  const treeFilterItem = treeFilter?.[item]?.value || [];
  return getTreeSelectedItemsCount(treeFilterItem);
};

export const getTotalSelectedFiltersCount = (filter: FiltersData): number => {
  const {
    booleanFilter = {},
    listFilter = {},
    sectionFilter = {},
    treeFilter = {},
    sortFilter = {},
    dateRange,
  } = filter;
  let count = 0;
  count += hasSelectedSort(sortFilter);
  if (dateRange) count += hasSelectedDateRange(dateRange);
  Object.keys(booleanFilter).forEach(
    (item) =>
      (count += countSelectedBooleanFilter(
        booleanFilter,
        item as BooleanFilterKeys
      ))
  );
  Object.keys(listFilter).forEach(
    (item) =>
      (count += countSelectedListFilter(listFilter, item as ListFilterKeys))
  );
  Object.keys(sectionFilter).forEach(
    (item) =>
      (count += countSelectedSectionFilter(
        sectionFilter,
        item as SectionFilterKeys
      ))
  );
  Object.keys(treeFilter).forEach(
    (item) =>
      (count += countSelectedTreeFilter(treeFilter, item as TreeFilterKeys))
  );
  return count;
};

export const updateFilterItem = (
  screen: MobileSiftScreen,
  filter: FiltersData,
  updateKey: FilterSelectionItemOptions,
  state:
    | boolean
    | ListFilterItem
    | SectionFilterInputItem
    | TreeFilterInputItem
    | SortFilterInput
    | DateRangeFilterItem
) => {
  let currentFilter = { ...filter };
  const {
    booleanFilter = {},
    listFilter = {},
    sectionFilter = {},
    treeFilter = {},
  } = currentFilter;
  if (updateKey === 'Sort') {
    currentFilter = {
      ...currentFilter,
      sortFilter: state as SortFilterInput,
    };
  } else if (
    isBooleanFilterKey(updateKey) &&
    !isUndefined(booleanFilter?.[updateKey])
  ) {
    currentFilter = {
      ...currentFilter,
      booleanFilter: { ...booleanFilter, [updateKey]: state as boolean },
    };
  } else if (
    isListFilterKey(updateKey) &&
    !isUndefined(listFilter?.[updateKey])
  ) {
    currentFilter = {
      ...currentFilter,
      listFilter: { ...listFilter, [updateKey]: state as ListFilterItem },
    };
  } else if (
    isSectionFilterKey(updateKey) &&
    !isUndefined(sectionFilter?.[updateKey])
  ) {
    currentFilter = {
      ...currentFilter,
      sectionFilter: {
        ...sectionFilter,
        [updateKey]: state as SectionFilterInputItem,
      },
    };
  } else if (
    isTreeFilterKey(updateKey) &&
    !isUndefined(treeFilter?.[updateKey])
  ) {
    currentFilter = {
      ...currentFilter,
      treeFilter: { ...treeFilter, [updateKey]: state as TreeFilterInputItem },
    };
  } else if (updateKey === 'Date Range') {
    currentFilter = {
      ...currentFilter,
      dateRange: state as DateRangeFilterItem,
    };
  }
  dispatch(
    updateMobileFiltersByScreen({
      screen,
      filter: currentFilter,
    })
  );
};

export const getSelectedMobileFilterIds = (
  appliedFilters: AppliedFiltersData | undefined,
  filterKey: FilterSelectionItemOptions
): string[] => {
  if (!appliedFilters) return [];
  const {
    listFilter = {},
    sectionFilter = {},
    treeFilter = {},
  } = appliedFilters;
  if (isListFilterKey(filterKey) && listFilter[filterKey]) {
    return listFilter[filterKey].map(({ id }) => id);
  }
  if (isSectionFilterKey(filterKey) && sectionFilter[filterKey]) {
    return sectionFilter[filterKey].map(({ id }) => id);
  }
  if (isTreeFilterKey(filterKey) && treeFilter[filterKey]) {
    return treeFilter[filterKey].map(({ id }) => id);
  }
  return [];
};

export const getSelectedMobileFilterValues = (
  appliedFilters: AppliedFiltersData | undefined,
  filterKey: FilterSelectionItemOptions
): string[] => {
  if (!appliedFilters) return [];
  const {
    listFilter = {},
    sectionFilter = {},
    treeFilter = {},
  } = appliedFilters;
  if (isListFilterKey(filterKey) && listFilter[filterKey]) {
    return listFilter[filterKey].map(({ value }) => value);
  }
  if (isSectionFilterKey(filterKey) && sectionFilter[filterKey]) {
    return sectionFilter[filterKey].map(({ value }) => value);
  }
  if (isTreeFilterKey(filterKey) && treeFilter[filterKey]) {
    return treeFilter[filterKey].map(({ value }) => value);
  }
  return [];
};

export const hasAppliedFilters = (
  screen: MobileSiftScreen,
  appliedFilters: AppliedFiltersData | undefined,
  hideFilters?: FilterSelectionItemOptions[]
): boolean => {
  if (!appliedFilters) return false;
  const {
    booleanFilter = [],
    sortFilter,
    dateRange,
    ...restFilters
  } = appliedFilters;
  if (booleanFilter.length) return true;
  const appliedSort = Object.values(SORT_FILTERS[screen] || {}).find(
    (x) =>
      sortFilter?.field === x.field && sortFilter?.direction !== x.isDefault
  );
  if (appliedSort) return true;
  const appliedDateRange = !isUndefined(dateRange) && !dateRange.isDefault;
  if (appliedDateRange) return true;
  const len = Object.values(restFilters).filter((type) =>
    Object.entries(type).some(
      ([key, value]) =>
        !hideFilters?.includes(key as FilterSelectionItemOptions) &&
        value.length > 0
    )
  ).length;
  return Boolean(len);
};

export const clearAppliedFiltersByType = (
  screen: MobileSiftScreen,
  filter: FiltersData,
  updateKey: FilterSelectionItemOptions
) => {
  let currentFilter = { ...filter };
  const {
    booleanFilter = {},
    listFilter = {},
    sectionFilter = {},
    treeFilter = {},
    sortFilter = {},
    dateRange,
  } = currentFilter;

  if (updateKey === 'Sort') {
    for (const itemKey in sortFilter) {
      const item = sortFilter[itemKey];

      if (item?.selected) {
        currentFilter = {
          ...currentFilter,
          sortFilter: {
            ...sortFilter,
            [itemKey]: { ...item, selected: item.isDefault ?? false },
          },
        };
      }
    }
  } else if (
    isBooleanFilterKey(updateKey) &&
    !isUndefined(booleanFilter?.[updateKey])
  ) {
    currentFilter = {
      ...currentFilter,
      booleanFilter: { ...booleanFilter, [updateKey]: false },
    };
  } else if (
    isListFilterKey(updateKey) &&
    !isUndefined(listFilter?.[updateKey])
  ) {
    const item = {
      ...listFilter?.[updateKey],
      value: listFilter?.[updateKey]?.value.map((x) => ({
        ...x,
        selected: false,
      })),
    } as ListFilterItem;

    currentFilter = {
      ...currentFilter,
      listFilter: { ...listFilter, [updateKey]: item },
    };
  } else if (
    isSectionFilterKey(updateKey) &&
    !isUndefined(sectionFilter?.[updateKey])
  ) {
    const item = {
      ...sectionFilter?.[updateKey],
      value: sectionFilter?.[updateKey]?.value.map((x) => ({
        ...x,
        selected: false,
      })),
    } as SectionFilterInputItem;

    currentFilter = {
      ...currentFilter,
      sectionFilter: {
        ...sectionFilter,
        [updateKey]: item,
      },
    };
  } else if (
    isTreeFilterKey(updateKey) &&
    !isUndefined(treeFilter?.[updateKey])
  ) {
    const item = {
      ...treeFilter?.[updateKey],
      value: unselectAllItems(treeFilter?.[updateKey]?.value),
    } as TreeFilterInputItem;

    currentFilter = {
      ...currentFilter,
      treeFilter: { ...treeFilter, [updateKey]: item },
    };
  } else if (updateKey === 'Date Range' && dateRange) {
    const { defaultRange } = dateRange;
    if (defaultRange)
      currentFilter = {
        ...currentFilter,
        dateRange: { ...defaultRange, defaultRange },
      };
    else currentFilter = { ...currentFilter, dateRange: undefined };
  }
  dispatch(
    updateMobileFiltersByScreen({
      screen,
      filter: currentFilter,
    })
  );
  dispatch(updateMobileAppliedFiltersByScreen({ screen }));
};

const unselectAllItems = (inputData: TreeInputData[]): TreeInputData[] => {
  return inputData.map((item) => {
    if (item.data) {
      return { ...item, data: unselectAllItems(item.data), selected: false };
    }
    return { ...item, selected: false };
  });
};
