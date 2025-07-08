import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  FilterRoute,
  FiltersPayload,
  RouteFilterState,
} from './filter-interface';
import { RootState } from '../root/ReduxStore.store';

export const FILTER_FEATURE_KEY = 'filtersData';

export interface FiltersState {
  routeFilters: RouteFilterState;
}

const initialState: FiltersState = {
  routeFilters: {},
};

export const filtersSlice = createSlice({
  name: FILTER_FEATURE_KEY,
  initialState,
  reducers: {
    updateFiltersByRoute(
      state,
      action: PayloadAction<{
        route: FilterRoute;
        filter: FiltersPayload;
        loading?: boolean;
      }>
    ) {
      const { route, filter, loading } = action.payload;
      const existing = state.routeFilters[route];

      if (!existing) {
        state.routeFilters[route] = {
          loading: loading ?? false,
          filters: filter,
        };
        return;
      }

      const updatedFilters: FiltersPayload = {
        sortOptions: {
          ...existing.filters.sortOptions,
          ...filter.sortOptions,
        },
        listFilter: {
          ...existing.filters.listFilter,
          ...filter.listFilter,
        },
      };

      state.routeFilters[route] = {
        loading: loading ?? existing.loading,
        filters: updatedFilters,
      };
    },
  },
});

export const { updateFiltersByRoute } = filtersSlice.actions;

export const getFiltersSliceState = (rootState: RootState): FiltersState =>
  rootState[FILTER_FEATURE_KEY];

export const getFilterByRoute = (route: FilterRoute) =>
  createSelector(
    getFiltersSliceState,
    (state) =>
      state.routeFilters[route] || {
        loading: false,
        filters: {},
      }
  );
