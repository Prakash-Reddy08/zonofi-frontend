import { useEffect } from 'react';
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

export const useInitializeFilters = ({
  route,
  open,
}: {
  route: FilterRoute;
  open: boolean;
}) => {
  const dispatch = useDispatch();

  const { filters } = useAppSelector(getFilterByRoute(route));

  useEffect(() => {
    if (!open) return;
    const { sortOptions = {}, listFilter = {} } = filters;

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
  }, [open, filters]);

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
