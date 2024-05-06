import { createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { RecordCheckInResponse } from './visit-model';
import { visitApi } from './visit-api';

export const VISIT_FEATURE_KEY = 'visitData';

export interface VisitState {
  visitedCustomers: RecordCheckInResponse[];
}

export const initialVisitState: VisitState = {
  visitedCustomers: [],
};

export const visitSlice = createSlice({
  name: VISIT_FEATURE_KEY,
  initialState: initialVisitState,
  reducers: {
    updateVisitedCustomers(state, action) {
      const newVisitedCustomers = [...state.visitedCustomers, action.payload];
      state.visitedCustomers = newVisitedCustomers;
    },
  },
  extraReducers(builder) {
    builder.addMatcher(
      visitApi.endpoints.recordVisit.matchFulfilled,
      (state, action) => {
        visitSlice.caseReducers.updateVisitedCustomers(state, action);
      }
    );
  },
});

export const visitReducer = visitSlice.reducer;
export const { updateVisitedCustomers } = visitSlice.actions;

export const getVisitSliceState = (rootState: RootState): VisitState =>
  rootState[VISIT_FEATURE_KEY];

export const getVisitedCustomers = createSelector(
  getVisitSliceState,
  (state) => state.visitedCustomers
);
