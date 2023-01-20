import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import _ from 'lodash';
import { RootState } from '../../root/ReduxStore';
import {
  Customers,
  FilterInputs,
  InputItem,
  ListInputItemOptions,
  Routes,
  Value,
} from './model';
import {
  customersList,
  hierarchyRoutesList,
  productsFacetsList,
} from './thunk';

export interface FiltersState {
  filters: FilterInputs;
  selectedFilters: FilterInputs | object;
  error: string;
}

const initialState: FiltersState = {
  filters: {
    arithmeticOperatorInputItem: null,
    listInputItem: {},
    stringInputItem: null,
    searchInputItem: {
      searchTerm: '',
      listInputItem: {},
    },
    booleanInputItem: null,
  },
  selectedFilters: {},
  error: null,
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    addListInputItems(
      state,
      action: PayloadAction<{ inputItems: any[]; key: string }>
    ) {
      state.filters.listInputItem[action.payload.key] =
        action.payload.inputItems.map((x) => {
          return {
            id: x.id,
            value: x.value,
            selected: false,
          };
        });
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
    updateSelectedFilters(state) {
      state.selectedFilters = state.filters;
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
    builder.addCase(productsFacetsList.fulfilled, (state, action) => {
      let inputItems: InputItem[];

      action.payload.forEach((x) => {
        x.values.forEach((y) => {
          inputItems.push({
            id: y.id,
            value: y.facetValueCode,
            selected: false,
            parentId: x.id,
          });
        });
      });

      filtersSlice.caseReducers.addListInputItems(state, {
        payload: {
          key: ListInputItemOptions.productsFacets,
          inputItems: inputItems,
        },
        type: 'productsFacets/all/fulfilled',
      });
    });
  },
});

export const {
  updateListInputItem,
  updateListSearchInputItem,
  updateSelectedFilters,
} = filtersSlice.actions;

export const getFilters = createSelector(
  (state: RootState): FilterInputs => state.filtersData.filters,
  (routes) => {
    return routes;
  }
);
export const getSelectedFilters = createSelector(
  (state: RootState): FilterInputs => state.filtersData.selectedFilters,
  (routes) => {
    return routes;
  }
);

export const filtersReducer = filtersSlice.reducer;
