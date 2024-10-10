import {
  createSelector,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import { ClockInHistory, CheckinLocation } from './modal';
import { salesApi } from './api';
import { RootState } from '../root';
import moment from 'moment';

export const SALES_SLICE_KEY = 'Sales';
export interface SalesState {
  todayClockInHistory: ClockInHistory | null;
  checkinLocation: CheckinLocation | null;
}

export const initialSalesState: SalesState = {
  todayClockInHistory: null,
  checkinLocation: null,
};

export const salesSlice = createSlice({
  name: SALES_SLICE_KEY,
  initialState: initialSalesState,
  reducers: {
    updateTodayClockInHistory(state, action: PayloadAction<ClockInHistory>) {
      state.todayClockInHistory = action.payload;
    },
    updateCheckinLocation(state, action: PayloadAction<CheckinLocation>) {
      state.checkinLocation = action.payload;
    },
  },
  extraReducers(builder) {
    builder.addMatcher(
      salesApi.endpoints.clockInHistory.matchFulfilled,
      (state, action) => {
        const foundTodayHistory = action.payload.records.find(
          (history) => history?.date === moment().format('YYYY-MM-DD')
        );

        if (foundTodayHistory) {
          const updatedAction = {
            ...action,
            payload: foundTodayHistory,
          };
          salesSlice.caseReducers.updateTodayClockInHistory(
            state,
            updatedAction
          );
        }
      }
    );
  },
});

export const salesReducer = salesSlice.reducer;

export const { updateTodayClockInHistory, updateCheckinLocation } =
  salesSlice.actions;

export const getSalesSliceState = (rootState: RootState): SalesState =>
  rootState[SALES_SLICE_KEY];

export const getTodayClockInHistory = createSelector(
  getSalesSliceState,
  (state) => state.todayClockInHistory
);

export const getCheckinLocation = createSelector(
  getSalesSliceState,
  (state) => state.checkinLocation
);
