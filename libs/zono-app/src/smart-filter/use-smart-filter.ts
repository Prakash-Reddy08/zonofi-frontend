import {
  BooleanFilterKeys,
  FiltersData,
  ListFilterInput,
  ListFilterKeys,
  MobileSiftScreen,
  dispatch,
  updateMobileFiltersByScreen,
} from '@zonofi/seller-rtk-store';
import {
  DEFAULT_DATE_RANGE_MAP,
  LIST_FILTERS_MAP,
  SORT_FILTERS,
} from '../constants';
import { useCallback } from 'react';
import { isUndefined } from 'lodash';

export interface InitializeFiltersInput {
  booleanFilterFields?: BooleanFilterKeys[];
  listFilterFields?: ListFilterKeys[];
}

export const useSmartFilter = (screen: MobileSiftScreen) => {
  const initializeFilters = useCallback(
    ({
      booleanFilterFields = [],
      listFilterFields = [],
    }: InitializeFiltersInput) => {
      try {
        const initialFilterState: FiltersData = {};
        if (booleanFilterFields.length) {
          const booleanFilter = Object.fromEntries(
            booleanFilterFields.map((x) => [x, false]),
          );
          initialFilterState.booleanFilter = booleanFilter;
        }
        if (listFilterFields.length) {
          const listFilter = Object.fromEntries(
            listFilterFields
              .filter((item) => !isUndefined(LIST_FILTERS_MAP?.[item]))
              .map((item) => [item, LIST_FILTERS_MAP[item]]),
          ) as Partial<ListFilterInput>;
          initialFilterState.listFilter = listFilter;
        }
        const sortFilter = SORT_FILTERS[screen];
        if (sortFilter) {
          initialFilterState.sortFilter = sortFilter;
        }
        const dateRange = DEFAULT_DATE_RANGE_MAP[screen];
        if (dateRange) {
          initialFilterState.dateRange = {
            ...dateRange,
            defaultRange: dateRange,
          };
        }
        if (screen)
          dispatch(
            updateMobileFiltersByScreen({
              screen,
              filter: initialFilterState,
              loading: false,
            }),
          );
      } catch (error) {
        console.log(error);
      }
    },
    [screen],
  );

  return { initializeFilters };
};
