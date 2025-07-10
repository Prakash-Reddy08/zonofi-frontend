import {
  AppliedFilters,
  dispatch,
  FilterRoute,
  FiltersPayload,
  ListFilterKey,
  ListFiltersMap,
  SortOptionsMap,
  updateFiltersByRoute,
} from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';
import { SORT_FILTERS } from './sort-filters';
import { DEFINED_FILTERS } from './defined-filter';

export const hasSelectedSort = (sortFilter: SortOptionsMap): number => {
  const selectedSort = Object.values(sortFilter).find((x) => x.selected);
  return Number(Boolean(selectedSort));
};

export const countSelectedListFilter = (
  listFilter: Partial<ListFiltersMap>,
  item: ListFilterKey
): number => {
  const listFilterItems = listFilter?.[item]?.values || [];
  return listFilterItems.filter((x) => x.selected).length;
};

export const hasAppliedFilters = (appliedFilters: AppliedFilters) => {
  return Object.values(appliedFilters).some((x) => !isEmpty(x));
};

export const isAnyFilterSelected = (filters: FiltersPayload): boolean => {
  if (!filters) return false;

  const listFilter = filters?.listFilter || {};
  const listSelected = Object.values(listFilter).some((filter: any) =>
    filter?.values?.some((item: any) => item.selected)
  );

  const sortOptions = filters?.sortOptions || {};
  const sortSelected = Object.values(sortOptions).some(
    (option: any) => option.selected
  );

  return listSelected || sortSelected;
};

export const initializeStaticFilters = (
  route: FilterRoute,
  filters: FiltersPayload
) => {
  const { sortOptions = {}, listFilter = {} } = filters;

  if (isEmpty(sortOptions) || isEmpty(listFilter)) {
    const sortOptions = SORT_FILTERS[route];
    const listFilter = DEFINED_FILTERS[route];

    dispatch(
      updateFiltersByRoute({
        loading: false,
        route,
        filter: { sortOptions, listFilter },
      })
    );
  }
};
