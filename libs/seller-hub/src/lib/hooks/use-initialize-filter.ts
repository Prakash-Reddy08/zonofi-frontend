import { useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { isEmpty } from 'lodash';
import {
  FilterRoute,
  FiltersPayload,
  getFilterByRoute,
  updateFiltersByRoute,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useDispatch } from 'react-redux';
import { DEFINED_FILTERS, SORT_FILTERS } from '../components';
import { isAnyFilterSelected } from '../components/filter/helpers';

export const useInitializeFilters = (route: FilterRoute, open: boolean) => {
  const dispatch = useDispatch();
  const location = useLocation();

  const searchParams = useMemo(
    () => new URLSearchParams(location.search),
    [location.search]
  );

  const { filters } = useAppSelector(getFilterByRoute(route));

  useEffect(() => {
    if (!open) return;
    const { sortOptions = {}, listFilter = {}, dateRange = {} } = filters;

    if (isEmpty(sortOptions) || isEmpty(listFilter)) {
      const staticSortOptions = SORT_FILTERS[route];
      const staticListFilter = DEFINED_FILTERS[route];

      dispatch(
        updateFiltersByRoute({
          loading: false,
          route,
          filter: {
            sortOptions: staticSortOptions,
            listFilter: staticListFilter,
          },
        })
      );
    }

    if (isEmpty(dateRange)) {
      const startDate = searchParams.get('startDate');
      const endDate = searchParams.get('endDate');

      if (startDate && endDate) {
        dispatch(
          updateFiltersByRoute({
            loading: false,
            route,
            filter: {
              dateRange: {
                startDate,
                endDate,
              },
            },
          })
        );
      }
    }
  }, [open, filters, searchParams]);

  const onUpdateFilter = (filter: FiltersPayload) => {
    dispatch(updateFiltersByRoute({ route, filter }));
  };

  const hasSelectedFilters = isAnyFilterSelected(filters);

  return {
    filters,
    onUpdateFilter,
    hasSelectedFilters,
  };
};
