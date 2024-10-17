import { createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root';

export const VISIT_FEATURE_KEY = 'visitData';

export interface VisitState {
  todayVisitedCustomersIds: string[];
}

export const initialVisitState: VisitState = {
  todayVisitedCustomersIds: [],
};

export const visitSlice = createSlice({
  name: VISIT_FEATURE_KEY,
  initialState: initialVisitState,
  reducers: {
    updateTodayVisitedCustomerIds(state, action) {
      let newList = [...state.todayVisitedCustomersIds];
      if (action.payload?.append) {
        newList = [...newList, ...action.payload.payload];
      } else {
        newList = action.payload.payload;
      }
      state.todayVisitedCustomersIds = newList;
    },
  },
});

export const visitReducer = visitSlice.reducer;
export const { updateTodayVisitedCustomerIds } = visitSlice.actions;

export const getVisitSliceState = (rootState: RootState): VisitState =>
  rootState[VISIT_FEATURE_KEY];

export const getTodayVisitCustomerIds = createSelector(
  getVisitSliceState,
  (state) => state.todayVisitedCustomersIds
);
