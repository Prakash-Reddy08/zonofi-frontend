import {
  AppliedFilters,
  ListFilterKey,
  ListFiltersMap,
  SortOptionsMap,
} from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';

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
