import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ClockInInfo, FieldAutomationConfig } from './trip-model';
import { RootState } from '../root/root-types';

export const TRIP_FEATURE_KEY = 'trip';

export interface TripState {
  clockInInfo: ClockInInfo | undefined;
  fieldAutomationConfig: FieldAutomationConfig;
  isFromCheckIn: boolean;
}

export const initialTripState: TripState = {
  clockInInfo: undefined,
  fieldAutomationConfig: {
    enableGeoTagging: false,
    geoFencingRadius: 100,
    disableRetailingWithoutCheckIn: false,
  },
  isFromCheckIn: false,
};

export const tripSlice = createSlice({
  name: TRIP_FEATURE_KEY,
  initialState: initialTripState,
  reducers: {
    updateClockInInfo(state, action: PayloadAction<ClockInInfo | undefined>) {
      if (action.payload?.clockIn) {
        state.clockInInfo = action.payload;
      } else {
        state.clockInInfo = undefined;
      }
    },
    updateFieldAutomationConfig(
      state,
      action: PayloadAction<Partial<FieldAutomationConfig>>
    ) {
      const oldConfig = state.fieldAutomationConfig || {
        enableGeoTagging: false,
        geoFencingRadius: 100,
        disableRetailingWithoutCheckIn: false,
      };
      state.fieldAutomationConfig = {
        ...oldConfig,
        ...action.payload,
      };
    },
    updateIsFromCheckIn(state, action: PayloadAction<boolean>) {
      state.isFromCheckIn = action.payload;
    },
  },
});

export const tripReducers = tripSlice.reducer;

export const {
  updateClockInInfo,
  updateFieldAutomationConfig,
  updateIsFromCheckIn,
} = tripSlice.actions;

export const getTripState = (rootState: RootState): TripState =>
  rootState[TRIP_FEATURE_KEY];

export const getClockInInfo = createSelector(
  getTripState,
  (state) => state.clockInInfo
);

export const getFieldAutomationConfig = createSelector(
  getTripState,
  (state) => state.fieldAutomationConfig
);

export const getIsFromCheckIn = createSelector(
  getTripState,
  (state) => state.isFromCheckIn
);
