import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CustomerVisitStatus } from './model';
import { RootState } from '../root';

export const TOAST_FEATURE_KEY = 'trip';

export interface TripState {
  currentTripId: string;
  todayVisitedCustomers: Record<string, CustomerVisitStatus>;
}

export const initialTripState = {
  currentTripId: '',
  todayVisitedCustomers: {},
};

export const tripSlice = createSlice({
  name: TOAST_FEATURE_KEY,
  initialState: initialTripState,
  reducers: {
    updateCurrentTripId(state, action: PayloadAction<string>) {
      state.currentTripId = action.payload;
    },
    updateTodayVisitedCustomers(
      state,
      action: PayloadAction<{
        customerId: string;
        visitStatus: CustomerVisitStatus;
      }>
    ) {
      const todayVisitedCustomers: Record<string, CustomerVisitStatus> =
        state.todayVisitedCustomers;
      todayVisitedCustomers[action.payload.customerId] =
        action.payload.visitStatus;
      state.todayVisitedCustomers = todayVisitedCustomers;
    },
  },
});

export const tripReducers = tripSlice.reducer;

export const { updateCurrentTripId, updateTodayVisitedCustomers } =
  tripSlice.actions;

export const getTripState = (rootState: RootState): TripState =>
  rootState[TOAST_FEATURE_KEY];

export const getCurrentTripId = createSelector(
  getTripState,
  (state) => state.currentTripId
);

export const getTodayVisitedCustomers = createSelector(
  getTripState,
  (state) => state.todayVisitedCustomers
);
