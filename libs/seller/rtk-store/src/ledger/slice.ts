import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { VoucherType } from './model';

export const LEDGER_FEATURE_KEY = 'ledgerData';

export interface LedgerState {
  searchView: boolean;
  searchKey: string;
  filter: Map<string, string>;
  customerLedgerSearchKey: string;
}

export const initialLedgerState: LedgerState = {
  searchView: false,
  searchKey: '',
  filter: new Map(),
  customerLedgerSearchKey: '',
};

export const ledgerSlice = createSlice({
  name: LEDGER_FEATURE_KEY,
  initialState: initialLedgerState,
  reducers: {
    updateLedgerSearchView(state, action: PayloadAction<boolean>) {
      state.searchView = action.payload;
    },
    updateLedgerSearchKey(state, action: PayloadAction<string>) {
      state.searchKey = action.payload;
    },
    updateLedgerFilter(state, action: PayloadAction<Map<string, string>>) {
      state.filter = action.payload;
    },
    updateCustomerLedgerSearchKey(state, action: PayloadAction<string>) {
      state.customerLedgerSearchKey = action.payload;
    },
  },
});

export const ledgerReducer = ledgerSlice.reducer;

export const {
  updateLedgerSearchView,
  updateLedgerSearchKey,
  updateLedgerFilter,
  updateCustomerLedgerSearchKey,
} = ledgerSlice.actions;

export const getLedgerSliceState = (rootState: RootState): LedgerState =>
  rootState[LEDGER_FEATURE_KEY];

export const getLedgerSearchView = createSelector(
  getLedgerSliceState,
  (state) => state.searchView
);

export const getLedgerSearchKey = createSelector(
  getLedgerSliceState,
  (state) => state.searchKey
);

export const getLedgerFilters = createSelector(
  getLedgerSliceState,
  (state) => state.filter
);

export const getCustomerLedgerSearchKey = createSelector(
  getLedgerSliceState,
  (state) => state.customerLedgerSearchKey
);
