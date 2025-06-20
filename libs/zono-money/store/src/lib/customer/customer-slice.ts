import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ActiveCustRootState } from '@zonofi/zono-money-store';

export const ACTIVE_CUSTOMER_FEATURE_KEY = 'activeCustomerData';

export interface ActiveCustomerState {
  selectedItemIds: string[];
}

export const initialActiveCustomerState: ActiveCustomerState = {
  selectedItemIds: [],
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
  },
});

export const activeCustomerReducer = activeCustomerSlice.reducer;

export const { updateSelectedItemIds, clearSelectedItemIds } =
  activeCustomerSlice.actions;

export const getActiveCustomersSliceState = (
  rootState: ActiveCustRootState
): ActiveCustomerState => rootState[ACTIVE_CUSTOMER_FEATURE_KEY];

export const getSelectedItemIds = createSelector(
  getActiveCustomersSliceState,
  (state) => state.selectedItemIds
);
