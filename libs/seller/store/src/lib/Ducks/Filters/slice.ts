import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import _ from 'lodash';
import { RootState } from '../../root/ReduxStore';
import { FilterInputs, InputItem, ListInputItemOptions } from './model';
import {
  customersList,
  divisionsList,
  hierarchyRoutesList,
  productsList,
} from './thunk';

export interface FiltersState {
  filters: FilterInputs;
  appliedFilters: FilterInputs | object;
  error: string;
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
  },
  appliedFilters: {},
  error: null,
};

const filtersSlice = createSlice({
  name: 'filters',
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
      state.filters.listInputItem[action.payload.key] =
        action.payload.inputItems?.map((x) => {
          if (action.payload.parentIdRequired) {
            return {
              id: x.id,
              value: x.value,
              selected: false,
              parentId: x?.parentId,
            };
          } else {
            return {
              id: x.id,
              value: x.value,
              selected: false,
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
            ...state.filters.searchInputItem.listInputItem,
            [action.payload.key]: action.payload.value,
          },
        },
      };
    },
    updateStringInputItems(
      state,
      action: PayloadAction<{
        value: string;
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
    updateAppliedFilters(state) {
      state.appliedFilters = state.filters;
    },
    clearFilters(state) {
      state.filters = {
        arithmeticOperatorInputItem: {},
        listInputItem: {},
        stringInputItem: {},
        searchInputItem: {
          searchTerm: '',
          listInputItem: {},
        },
        booleanInputItem: {},
      };
      state.appliedFilters = {};
      state.error = null;
    },
    addBooleanInputItem(
      state,
      action: PayloadAction<{ key: string; value: boolean }>
    ) {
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
  },
  extraReducers: (builder) => {
    builder.addCase(customersList.fulfilled, (state, action) => {
      const inputItems: InputItem[] = action.payload.map((x) => {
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
    });
    builder.addCase(hierarchyRoutesList.fulfilled, (state, action) => {
      const inputItems: InputItem[] = action.payload.map((x) => {
        return {
          id: x.customerGroupId,
          value: x.customerGroupName,
          selected: false,
        };
      });
      filtersSlice.caseReducers.addListInputItems(state, {
        payload: {
          key: ListInputItemOptions.routes,
          inputItems: inputItems,
        },
        type: 'routes/all/fulfilled',
      });
    });
    builder.addCase(productsList.fulfilled, (state, action) => {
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
                value: y.facetValueCode,
                selected: false,
                parentId: x.id,
              };
            }),
            parentIdRequired: true,
          },
          type: 'products/all/fulfilled',
        });
      });
    });
    builder.addCase(divisionsList.fulfilled, (state, action) => {
      console.log(action, 'action.payload.map');
      const inputItems: InputItem[] = action.payload.map((x) => {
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
    });
  },
});

export const {
  updateListInputItem,
  updateListSearchInputItem,
  updateAppliedFilters,
  addStringInputItems,
  updateStringInputItems,
  addBooleanInputItem,
  updateBooleanInputItem,
  clearFilters,
} = filtersSlice.actions;

export const getFilters = createSelector(
  (state: RootState): FilterInputs => state.filtersData.filters,
  (routes) => {
    return routes;
  }
);
export const getAppliedFilters = createSelector(
  (state: RootState): FilterInputs => state.filtersData.appliedFilters,
  (routes) => {
    return routes;
  }
);

export const filtersReducer = filtersSlice.reducer;
