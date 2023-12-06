import {
  FilterInputs,
  InputItem,
  Operator,
  RecentSearchTypes,
  SortDirection,
  SortField,
} from './model';
import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';

export const FILTER_FEATURE_KEY = 'filtersData';
export interface FiltersState {
  filters: FilterInputs;
  appliedFilters: FilterInputs | object;
  sortField: SortField;
  error: string | null;
  searchKey?: string;
  searchActive?: boolean;
  pagination?: number;
  filtersActive?: boolean;
  recentSearches: {
    products: string[];
    schemes: string[];
    orders: string[];
    trackPos: string[];
    cart: string[];
    returns: string[];
    ledger: string[];
    invoice: string[];
  };
}

const initialState: FiltersState = {
  filters: {
    arithmeticOperatorInputItem: {},
    listInputItem: {},
    stringInputItem: {},
    searchInputItem: {
      searchTerm: '',
      listInputItem: {},
    },
    booleanInputItem: {},
    calendarInputItem: {},
    sortField: { field: '', direction: SortDirection.ASCENDING },
  },
  recentSearches: {
    products: [],
    schemes: [],
    orders: [],
    trackPos: [],
    cart: [],
    returns: [],
    ledger: [],
    invoice: [],
  },
  appliedFilters: {
    sortField: {
      field: '',
      direction: SortDirection.ASCENDING,
    },
  },
  sortField: {
    field: '',
    direction: SortDirection.ASCENDING,
  },
  error: null,
  searchKey: '',
  searchActive: false,
  pagination: 20,
  filtersActive: false,
};

export const filtersSlice = createSlice({
  name: FILTER_FEATURE_KEY,
  initialState,
  reducers: {
    addListInputItems(
      state,
      action: PayloadAction<{
        inputItems: any[];
        key: string;
        parentIdRequired?: boolean;
      }>
    ) {
      // @ts-ignore
      state.filters.listInputItem[action.payload.key] =
        action.payload.inputItems?.map((x) => {
          if (action.payload.parentIdRequired) {
            return {
              id: x.id,
              value: x.value,
              selected: false,
              parentId: x?.parentId,
              eitherOr: x?.eitherOr ?? false,
            };
          } else {
            return {
              id: x.id,
              value: x.value,
              selected: false,
              eitherOr: x?.eitherOr ?? false,
            };
          }
        });
    },
    addStringInputItems(
      state,
      action: PayloadAction<{
        value: string;
        key: string;
      }>
    ) {
      // @ts-ignore
      state.filters.stringInputItem[action.payload.key] = action.payload.value;
    },
    updateListInputItem(
      state,
      action: PayloadAction<{ value: InputItem[]; key: string }>
    ) {
      state.filters = {
        ...state.filters,
        listInputItem: {
          ...state.filters.listInputItem,
          [action.payload.key]: action.payload.value,
        },
      };
    },
    updateListSearchInputItem(
      state,
      action: PayloadAction<{
        searchTerm: string;
        value: InputItem[];
        key: string;
      }>
    ) {
      state.filters = {
        ...state.filters,
        searchInputItem: {
          searchTerm: action?.payload?.searchTerm,
          listInputItem: {
            ...state.filters.searchInputItem?.listInputItem,
            [action.payload.key]: action.payload.value,
          },
        },
      };
    },
    updateStringInputItems(
      state,
      action: PayloadAction<{
        value: string | number;
        key: string;
      }>
    ) {
      state.filters = {
        ...state.filters,
        stringInputItem: {
          ...state.filters.stringInputItem,
          [action.payload.key]: action.payload.value,
        },
      };
    },
    updateCalendarInputItem(
      state,
      action: PayloadAction<{
        value: string;
        key: string;
      }>
    ) {
      state.filters = {
        ...state.filters,
        calendarInputItem: {
          [action.payload.key]: action.payload.value,
        },
      };
    },
    updateAppliedFilters(state) {
      state.appliedFilters = state.filters;
    },
    clearAppliedFilter(state, action: PayloadAction<undefined | SortField>) {
      state.appliedFilters = {
        sortField: action.payload || {
          field: '',
          direction: SortDirection.ASCENDING,
        },
      };
      if (state?.filters?.sortField) {
        state.filters.sortField = action.payload || {
          field: '',
          direction: SortDirection.ASCENDING,
        };
      }
      if (state?.filters?.searchInputItem) {
        state.filters.searchInputItem.searchTerm = '';
        state.filters.searchInputItem.listInputItem = {};
      }
      if (state.filters.listInputItem) {
        state.filters.listInputItem = Object.fromEntries(
          Object.entries(state.filters.listInputItem).map(([key, value]) => [
            key,
            value?.map((x: any) => {
              return { ...x, selected: false };
            }),
          ])
        );
      }
      if (state.filters.calendarInputItem) {
        state.filters.calendarInputItem = {};
      }
      if (state.filters.stringInputItem) {
        state.filters.stringInputItem = Object.fromEntries(
          Object.keys(state.filters.stringInputItem).map((key) => [key, ''])
        );
      }
      if (state.filters.booleanInputItem) {
        state.filters.booleanInputItem = Object.fromEntries(
          Object.keys(state.filters.booleanInputItem).map((key) => [key, false])
        );
      }
      if (state.filters.arithmeticOperatorInputItem) {
        state.filters.arithmeticOperatorInputItem = Object.fromEntries(
          Object.keys(state.filters.arithmeticOperatorInputItem).map((key) => [
            key,
            { operator: 'lt', value: 0 },
          ])
        );
      }
    },
    addBooleanInputItem(
      state,
      action: PayloadAction<{ key: string; value: boolean }>
    ) {
      // @ts-ignore
      state.filters.booleanInputItem[action.payload.key] = action.payload.value;
    },
    updateBooleanInputItem(
      state,
      action: PayloadAction<{ key: string; value: boolean }>
    ) {
      state.filters = {
        ...state.filters,
        booleanInputItem: {
          ...state.filters.booleanInputItem,
          [action.payload.key]: action.payload.value,
        },
      };
    },
    updateSearchKey(state, action: PayloadAction<string>) {
      state.searchKey = action.payload;
    },
    updateSearchActive(state, action: PayloadAction<boolean>) {
      state.searchActive = action.payload;
    },
    updateFiltersActive(state, action: PayloadAction<boolean>) {
      state.filtersActive = action.payload;
    },
    updatePaginationKey(state, action: PayloadAction<number>) {
      state.pagination = action.payload;
    },
    updateRecentSearches(
      state,
      action: PayloadAction<{ typed: RecentSearchTypes; searchTerm: string }>
    ) {
      if (
        !state.recentSearches[action.payload.typed].includes(
          action.payload.searchTerm
        )
      ) {
        state.recentSearches[action.payload.typed] = [
          ...state.recentSearches[action.payload.typed],
          action.payload.searchTerm,
        ];
      }
    },
    addOperationInputItem(
      state,
      action: PayloadAction<{ key: string; operator: Operator; value: number }>
    ) {
      // @ts-ignore
      state.filters.arithmeticOperatorInputItem[action.payload.key] = {
        operator: action.payload.operator,
        value: action.payload.value,
      };
    },
    updateOperationInputItem(
      state,
      action: PayloadAction<{ key: string; operator: Operator; value: number }>
    ) {
      state.filters = {
        ...state.filters,
        arithmeticOperatorInputItem: {
          ...state.filters.arithmeticOperatorInputItem,
          [action.payload.key]: {
            operator: action.payload.operator,
            value: action.payload.value,
          },
        },
      };
    },
    updateSortField(state, action: PayloadAction<SortField>) {
      state.filters.sortField = action.payload;
    },
    updateInitialSortField(state, action: PayloadAction<SortField>) {
      const s = { ...state.appliedFilters } as FilterInputs;
      s.sortField = action.payload;
      state.appliedFilters = s;
      state.filters.sortField = action.payload;
    },
  },
});

export const {
  updateListInputItem,
  addListInputItems,
  updateCalendarInputItem,
  updateListSearchInputItem,
  updateAppliedFilters,
  addStringInputItems,
  updateStringInputItems,
  addBooleanInputItem,
  updateBooleanInputItem,
  updateSearchKey,
  updateFiltersActive,
  updateSearchActive,
  clearAppliedFilter,
  addOperationInputItem,
  updateOperationInputItem,
  updatePaginationKey,
  updateRecentSearches,
  updateSortField,
  updateInitialSortField,
} = filtersSlice.actions;

export const getFiltersSliceState = (rootState: RootState): FiltersState =>
  rootState[FILTER_FEATURE_KEY];

export const getFilters = createSelector(
  getFiltersSliceState,
  (state) => state.filters
);
export const getAppliedFilters = createSelector(
  getFiltersSliceState,
  (state) => state.appliedFilters as FilterInputs
);

export const getSearchKey = createSelector(
  getFiltersSliceState,
  (state) => state?.searchKey
);

export const getSearchActive = createSelector(
  getFiltersSliceState,
  (state) => state?.searchActive
);

export const getFiltersActive = createSelector(
  getFiltersSliceState,
  (state) => state?.filtersActive
);

export const getPaginationKey = createSelector(
  getFiltersSliceState,
  (state) => state?.pagination
);

export const getRecentSearches = createSelector(
  getFiltersSliceState,
  (state) => state?.recentSearches
);

export const getSortField = createSelector(
  getFiltersSliceState,
  (state) => state?.filters?.sortField
);
