import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ClockInInfo } from './trip-model';
import { RootState } from '../root/root-types';

export const TRIP_FEATURE_KEY = 'trip';

export interface TripState {
  showClockInOutModal: boolean;
  clockInInfo: ClockInInfo | undefined;
}

export const initialTripState: TripState = {
  clockInInfo: undefined,
  showClockInOutModal: false,
};

export const tripSlice = createSlice({
  name: TRIP_FEATURE_KEY,
  initialState: initialTripState,
  reducers: {
    updateShowClockInOutModal(state, action: PayloadAction<boolean>) {
      state.showClockInOutModal = action.payload;
    },
    updateClockInInfo(state, action: PayloadAction<ClockInInfo | undefined>) {
      if (action.payload?.clockIn) {
        state.clockInInfo = action.payload;
      } else {
        state.clockInInfo = undefined;
      }
    },
  },
});

export const tripReducers = tripSlice.reducer;

export const { updateShowClockInOutModal, updateClockInInfo } =
  tripSlice.actions;

export const getTripState = (rootState: RootState): TripState =>
  rootState[TRIP_FEATURE_KEY];

export const getClockInInfo = createSelector(
  getTripState,
  (state) => state.clockInInfo
);

export const getShowClockInOutModal = createSelector(
  getTripState,
  (state) => state.showClockInOutModal
);
