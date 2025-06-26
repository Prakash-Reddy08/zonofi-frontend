import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ActiveCustRootState, DateRangeState } from '@zonofi/zono-money-store';
import moment from 'moment';

export const ACTIVE_CUSTOMER_FEATURE_KEY = 'activeCustomerData';

export interface ActiveCustomerState {
  selectedItemIds: string[];
  appliedDateRange: DateRangeState;
}

export const initialActiveCustomerState: ActiveCustomerState = {
  selectedItemIds: [],
  appliedDateRange: {
    key: 'selection',
    startDate: moment().startOf('day').toDate(),
    endDate: moment().startOf('day').toDate(),
  },
};

export const activeCustomerSlice = createSlice({
  name: ACTIVE_CUSTOMER_FEATURE_KEY,
  initialState: initialActiveCustomerState,
  reducers: {
    updateSelectedItemIds(state, action: PayloadAction<string>) {
      const id = action.payload;

      const index = state.selectedItemIds.indexOf(id);
      if (index > -1) {
        state.selectedItemIds.splice(index, 1);
      } else {
        state.selectedItemIds.push(id);
      }
    },
    clearSelectedItemIds(state) {
      state.selectedItemIds = [];
    },
    updateAppliedDateRange(state, action: PayloadAction<DateRangeState>) {
      state.appliedDateRange = action.payload;
    },
  },
});

export const activeCustomerReducer = activeCustomerSlice.reducer;

export const {
  updateSelectedItemIds,
  clearSelectedItemIds,
  updateAppliedDateRange,
} = activeCustomerSlice.actions;

export const getActiveCustomersSliceState = (
  rootState: ActiveCustRootState
): ActiveCustomerState => rootState[ACTIVE_CUSTOMER_FEATURE_KEY];

export const getSelectedItemIds = createSelector(
  getActiveCustomersSliceState,
  (state) => state.selectedItemIds
);

export const getAppliedDateRange = createSelector(
  getActiveCustomersSliceState,
  (state) => state.appliedDateRange
);
