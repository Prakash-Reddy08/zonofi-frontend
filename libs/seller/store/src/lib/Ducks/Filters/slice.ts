import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import _ from 'lodash';
import { RootState } from '../../root/ReduxStore';
import {
  Customers,
  FilterInputs,
  InputItem,
  ListInputItemOptions,
} from './model';
import { customersList } from './thunk';

export interface FiltersState {
  filters: FilterInputs;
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
    includePendingPayments: false,
  },
  error: null,
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    addCustomers(state, action: PayloadAction<Customers[]>) {
      state.filters.listInputItem[ListInputItemOptions.customers] =
        action.payload.map((x) => {
          return {
            id: x.id,
            value: x.companyName,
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
  },
  extraReducers: {
    [customersList.fulfilled as unknown as string]: (state, action) => {
      filtersSlice.caseReducers.addCustomers(state, action);
    },
  },
});

export const { updateListInputItem, updateListSearchInputItem } =
  filtersSlice.actions;

export const getFilters = createSelector(
  (state: RootState): FilterInputs => state.filtersData.filters,
  (routes) => {
    return routes;
  }
);

export const filtersReducer = filtersSlice.reducer;
