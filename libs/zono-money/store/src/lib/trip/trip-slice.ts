import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ClockInData, CurrentTrip } from './trip-model';
import { RootState } from '../root/root-types';

export const TRIP_FEATURE_KEY = 'trip';

export interface TripState {
  ongoingTrip: CurrentTrip;
  todayClockInData: ClockInData;
}

export const initialTripState: TripState = {
  ongoingTrip: {
    tripId: null,
    visitId: null,
  },
  todayClockInData: {
    totalWorkingHours: {
      hours: 0,
      minutes: 0,
    },
  },
};

export const tripSlice = createSlice({
  name: TRIP_FEATURE_KEY,
  initialState: initialTripState,
  reducers: {
    updateOngoingTrip(state, action: PayloadAction<Partial<CurrentTrip>>) {
      const existingTrip = state.ongoingTrip;
      const updatedTrip = action.payload;
      state.ongoingTrip = { ...existingTrip, ...updatedTrip };
    },
    updateTodayClockInData(state, action: PayloadAction<ClockInData>) {
      state.todayClockInData = action.payload;
    },
  },
});

export const tripReducers = tripSlice.reducer;

export const { updateOngoingTrip, updateTodayClockInData } = tripSlice.actions;

export const getTripState = (rootState: RootState): TripState =>
  rootState[TRIP_FEATURE_KEY];

export const getCurrentTrip = createSelector(
  getTripState,
  (state) => state.ongoingTrip
);

export const getCurrentTripId = createSelector(
  getTripState,
  (state) => state.ongoingTrip.tripId
);

export const getActiveVisitId = createSelector(
  getTripState,
  (state) => state.ongoingTrip.visitId
);

export const getActiveVisitCustomer = createSelector(
  getTripState,
  (state) => state.ongoingTrip.activeCustomer
);

export const getTodayClockInData = createSelector(
  getTripState,
  (state) => state.todayClockInData
);
