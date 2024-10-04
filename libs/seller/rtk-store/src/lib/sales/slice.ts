import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SalesClockInInfo } from './modal';
import { salesApi } from './api';
import { RootState } from '../root';

export const SALES_SLICE_KEY = 'Sales';
export interface SalesState {
  salesClockInInfo: SalesClockInInfo | null;
}

export const initialSalesState: SalesState = {
  salesClockInInfo: null,
};

export const salesSlice = createSlice({
  name: SALES_SLICE_KEY,
  initialState: initialSalesState,
  reducers: {
    updatSalesClockInInfo(state, action: PayloadAction<SalesClockInInfo>) {
      state.salesClockInInfo = action.payload;
    },
  },
  extraReducers(builder) {
    builder.addMatcher(
      salesApi.endpoints.salesClockInNOut.matchFulfilled,
      (state, action) => {
        const updatedAction = {
          ...action,
          payload: action.payload.data,
        };
        salesSlice.caseReducers.updatSalesClockInInfo(state, updatedAction);
      }
    );
  },
});

export const salesReducer = salesSlice.reducer;

export const { updatSalesClockInInfo } = salesSlice.actions;

export const getSalesSliceState = (rootState: RootState): SalesState =>
  rootState[SALES_SLICE_KEY];

export const getSalesClockInInfo = createSelector(
  getSalesSliceState,
  (state) => state.salesClockInInfo
);
