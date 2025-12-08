import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CheckInInfo, ClockInInfo, FieldAutomationConfig } from './trip-model';
import { RootState } from '../root/root-types';

export const TRIP_FEATURE_KEY = 'trip';

export interface TripState {
  clockInInfo: ClockInInfo | undefined;
  checkInInfo: CheckInInfo | undefined;
  fieldAutomationConfig: FieldAutomationConfig;
  isFromCheckIn: boolean;
  customerAddress: {
    address1: string;
    address2: string;
  };
  beatPlanScheduleIds: {
    beatPlanScheduleCustomerId: string | null;
    beatPlanScheduleRouteId: string | null;
  };
}

export const initialTripState: TripState = {
  clockInInfo: undefined,
  fieldAutomationConfig: {
    enableGeoTagging: false,
    geoFencingRadius: 100,
    disableRetailingWithoutCheckIn: false,
  },
  isFromCheckIn: false,
  customerAddress: {
    address1: '',
    address2: '',
  },
  beatPlanScheduleIds: {
    beatPlanScheduleCustomerId: null,
    beatPlanScheduleRouteId: null,
  },
  checkInInfo: undefined,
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
    updateCustomerAddress(
      state,
      action: PayloadAction<{ address1: string; address2: string }>
    ) {
      state.customerAddress = action.payload;
    },
    updateBeatPlanScheduleIds(
      state,
      action: PayloadAction<{
        beatPlanScheduleCustomerId: string | null;
        beatPlanScheduleRouteId: string | null;
      }>
    ) {
      state.beatPlanScheduleIds = action.payload;
    },
    updateCheckInInfo(state, action: PayloadAction<CheckInInfo | undefined>) {
      if (action.payload?.checkInId) {
        state.checkInInfo = action.payload;
      } else {
        state.checkInInfo = undefined;
      }
    },
  },
});

export const tripReducers = tripSlice.reducer;

export const {
  updateClockInInfo,
  updateFieldAutomationConfig,
  updateIsFromCheckIn,
  updateCustomerAddress,
  updateBeatPlanScheduleIds,
  updateCheckInInfo,
} = tripSlice.actions;

export const getTripState = (rootState: RootState): TripState =>
  rootState[TRIP_FEATURE_KEY];

export const getClockInInfo = createSelector(
  getTripState,
  (state) => state.clockInInfo
);

export const getCheckInInfo = createSelector(
  getTripState,
  (state) => state.checkInInfo
);

export const getFieldAutomationConfig = createSelector(
  getTripState,
  (state) => state.fieldAutomationConfig
);

export const getIsFromCheckIn = createSelector(
  getTripState,
  (state) => state.isFromCheckIn
);

export const getCustomerAddress = createSelector(
  getTripState,
  (state) => state.customerAddress
);

export const getBeatPlanScheduleIds = createSelector(
  getTripState,
  (state) => state.beatPlanScheduleIds
);
