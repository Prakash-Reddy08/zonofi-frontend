import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { filtersApi } from './api';
import _ from 'lodash';
import {
  FilterInputs,
  ArithmeticOperatorInputOptions,
  BooleanInputItemOptions,
  InputItem,
  ListInputItemOptions,
  Operator,
  StringInputItemOptions,
  SortDirection,
  SortField,
} from './enum';

export const FILTER_FEATURE_KEY = 'filtersData';

export interface FiltersState {
  filters: FilterInputs;
  appliedFilters: FilterInputs;
  error: string | null;
  searchKey?: string;
  searchKeyList?: string[];
  searchActive?: boolean;
  searchActiveScreen?: string;
  pagination?: number;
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
    sortField: { field: '', direction: SortDirection.ASCENDING },
  },
  appliedFilters: {
    sortField: {
      field: '',
      direction: SortDirection.ASCENDING,
    },
  },
  error: null,
  searchKey: '',
  searchActive: false,
  searchActiveScreen: '',
  pagination: 20,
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
      const key = action.payload.key as ListInputItemOptions;
      const data = action.payload.inputItems?.map((x) => {
        if (action.payload.parentIdRequired) {
          return {
            id: x.id,
            value: x.value,
            selected: x?.selected ?? false,
            parentId: x?.parentId,
            eitherOr: x?.eitherOr ?? false,
          };
        } else {
          return {
            id: x.id,
            value: x.value,
            selected: x?.selected ?? false,
            eitherOr: x?.eitherOr ?? false,
          };
        }
      });
      if (state.filters) {
        if (state.filters.listInputItem) {
          state.filters.listInputItem[key] = data;
        } else {
          // @ts-ignore
          state.filters.listInputItem = { [key]: data };
        }
      }
    },
    addStringInputItems(
      state,
      action: PayloadAction<{
        value: string;
        key: string;
      }>
    ) {
      const key = action.payload.key as StringInputItemOptions;
      const data = action.payload.value;
      if (state.filters) {
        if (state.filters.stringInputItem) {
          state.filters.stringInputItem[key] = data;
        } else {
          // @ts-ignore
          state.filters.stringInputItem = { [key]: data };
        }
      }
    },
    updateListInputItem(
      state,
      action: PayloadAction<{ value: InputItem[]; key: string }>
    ) {
      if (state.filters.listInputItem) {
        state.filters.listInputItem[
          action.payload.key as ListInputItemOptions
        ] = action.payload.value;
      }
    },
    deleteListInputItem(state, action: PayloadAction<{ key: string }>) {
      const newState: any = _.omit(
        state.filters.listInputItem,
        action.payload.key
      );
      if (state.filters.listInputItem) {
        state.filters.listInputItem[
          action.payload.key as ListInputItemOptions
        ] = newState;
      }
    },
    updateListSearchInputItem(
      state,
      action: PayloadAction<{
        searchTerm: string;
        value: InputItem[];
        key: string;
      }>
    ) {
      if (state.filters.searchInputItem) {
        const newState = {
          searchTerm: action?.payload?.searchTerm,
          listInputItem: {
            ...state.filters.searchInputItem?.listInputItem,
            [action.payload.key as ListInputItemOptions]: action.payload.value,
          },
        };
        state.filters.searchInputItem = newState;
      }
    },
    updateStringInputItems(
      state,
      action: PayloadAction<{
        value: string | number;
        key: string;
      }>
    ) {
      if (state.filters.stringInputItem) {
        state.filters.stringInputItem[
          action.payload.key as StringInputItemOptions
        ] = action.payload.value.toString();
      }
    },
    updateCalendarInputItem(
      state,
      action: PayloadAction<{
        value: string;
        key: string;
      }>
    ) {
      if (state.filters.calendarInputItem) {
        state.filters.calendarInputItem[action.payload.key] =
          action.payload.value;
      }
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
    clearAppliedFilter(state) {
      state.appliedFilters = {
        sortField: { field: '', direction: SortDirection.ASCENDING },
      };
      state.filters = {
        sortField: { field: '', direction: SortDirection.ASCENDING },
      };
    },
    addBooleanInputItem(
      state,
      action: PayloadAction<{ key: string; value: boolean }>
    ) {
      // @ts-ignore
      state.filters.booleanInputItem[
        action.payload.key as BooleanInputItemOptions
      ] = action.payload.value;
    },
    updateBooleanInputItem(
      state,
      action: PayloadAction<{ key: string; value: boolean }>
    ) {
      if (state.filters.booleanInputItem) {
        state.filters.booleanInputItem[
          action.payload.key as BooleanInputItemOptions
        ] = action.payload.value;
      }
    },
    updateSearchKey(state, action: PayloadAction<string>) {
      state.searchKey = action.payload;
    },
    updateSearchKeyList(state, action: PayloadAction<string[]>) {
      state.searchKeyList = action.payload;
    },
    addSearchKeyToList(state, action: PayloadAction<string>) {
      if (state.searchKeyList) {
        if (!state.searchKeyList.includes(action.payload)) {
          state.searchKeyList?.push(action.payload);
        }
      } else {
        state.searchKeyList = [action.payload];
      }
    },
    updateSearchActive(state, action: PayloadAction<boolean>) {
      state.searchActive = action.payload;
    },
    updateSearchActiveScreen(state, action: PayloadAction<string>) {
      state.searchActiveScreen = action.payload;
    },
    updatePaginationKey(state, action: PayloadAction<number>) {
      state.pagination = action.payload;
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
      const { key, operator, value } = action.payload;
      if (state.filters.arithmeticOperatorInputItem) {
        state.filters.arithmeticOperatorInputItem[
          key as ArithmeticOperatorInputOptions
        ] = { operator, value };
      }
    },
    // mobile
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
  extraReducers: (builder) => {
    builder.addMatcher(
      filtersApi.endpoints.filterCustomerList.matchFulfilled,
      (state, action) => {
        const inputItems: InputItem[] = action.payload?.map((x) => {
          return {
            id: x.id,
            value: x.companyName,
            selected: false,
          };
        });
        filtersSlice.caseReducers.addListInputItems(state, {
          payload: {
            key: ListInputItemOptions.customers,
            inputItems: inputItems,
          },
          type: 'customers/all/fulfilled',
        });
      }
    );
    builder.addMatcher(
      filtersApi.endpoints.filterHierarchyList.matchFulfilled,
      (state, action) => {
        const inputItems: InputItem[] = action.payload?.map((x) => {
          return {
            id: x.customerGroupId,
            value: x.customerGroupName,
            selected: false,
          };
        });
        filtersSlice.caseReducers.addListInputItems(state, {
          payload: {
            key: ListInputItemOptions.groups,
            inputItems: inputItems,
          },
          type: 'routes/all/fulfilled',
        });
      }
    );
    builder.addMatcher(
      filtersApi.endpoints.filterProductsList.matchFulfilled,
      (state, action) => {
        const inputItems: InputItem[] = action.payload.divisions?.map((x) => {
          return {
            id: x.id,
            value: x.code,
            selected: false,
          };
        });
        filtersSlice.caseReducers.addListInputItems(state, {
          payload: {
            key: 'Product Divisions',
            inputItems: inputItems,
          },
          type: 'products/all/fulfilled',
        });
        action.payload.facets?.forEach((x) => {
          filtersSlice.caseReducers.addListInputItems(state, {
            payload: {
              key: x.facetCode,
              inputItems: x.values?.map((y) => {
                return {
                  id: y.id,
                  value: y.facetValue,
                  selected: false,
                  parentId: x.id,
                };
              }),
              parentIdRequired: true,
            },
            type: 'products/all/fulfilled',
          });
        });
      }
    );
    builder.addMatcher(
      filtersApi.endpoints.filterDivisionList.matchFulfilled,
      (state, action) => {
        const inputItems: InputItem[] = action.payload?.divisions?.map((x) => {
          return {
            id: x.id,
            value: x.code,
            selected: false,
          };
        });
        filtersSlice.caseReducers.addListInputItems(state, {
          payload: {
            key: ListInputItemOptions.divisions,
            inputItems: inputItems,
          },
          type: 'divisions/all/fulfilled',
        });
      }
    );
    builder.addMatcher(
      filtersApi.endpoints.filterTeamMembersList.matchFulfilled,
      (state, action) => {
        const inputItems: InputItem[] = action.payload?.map((x) => {
          return {
            id: x.id,
            value: x.name,
            selected: false,
          };
        });
        filtersSlice.caseReducers.addListInputItems(state, {
          payload: {
            key: ListInputItemOptions.teamMembers,
            inputItems: inputItems,
          },
          type: 'teamMembers/all/fulfilled',
        });
      }
    );
    builder.addMatcher(
      filtersApi.endpoints.filterAllStates.matchFulfilled,
      (state, action) => {
        const inputItems: InputItem[] = action.payload?.map((x) => {
          return {
            id: x.id,
            value: x.name,
            selected: false,
          };
        });
        filtersSlice.caseReducers.addListInputItems(state, {
          payload: {
            key: ListInputItemOptions.states,
            inputItems: inputItems,
          },
          type: 'states/all/fulfilled',
        });
      }
    );
    builder.addMatcher(
      filtersApi.endpoints.filterCollectionList.matchFulfilled,
      (state, action) => {
        const inputItems: InputItem[] = action.payload?.collections?.map(
          (x) => {
            return {
              id: x?.parentId,
              value: x?.slug,
              selected: false,
            };
          }
        );
        filtersSlice.caseReducers.addListInputItems(state, {
          payload: {
            key: ListInputItemOptions.collections,
            inputItems: inputItems,
          },
          type: 'collections/all/fulfilled',
        });
      }
    );
  },
});

export const {
  updateListInputItem,
  addListInputItems,
  deleteListInputItem,
  updateCalendarInputItem,
  updateListSearchInputItem,
  updateAppliedFilters,
  addStringInputItems,
  updateStringInputItems,
  addBooleanInputItem,
  updateBooleanInputItem,
  updateSearchKey,
  updateSearchActive,
  clearAppliedFilter,
  addOperationInputItem,
  updateOperationInputItem,
  updatePaginationKey,
  updateSearchKeyList,
  addSearchKeyToList,
  updateSearchActiveScreen,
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

export const getSearchActiveScreen = createSelector(
  getFiltersSliceState,
  (state) => state?.searchActiveScreen
);

export const getPaginationKey = createSelector(
  getFiltersSliceState,
  (state) => state?.pagination
);

export const getSearchKeyList = createSelector(
  getFiltersSliceState,
  (state) => state?.searchKeyList
);

export const getSortField = createSelector(
  getFiltersSliceState,
  (state) => state?.filters?.sortField
);
