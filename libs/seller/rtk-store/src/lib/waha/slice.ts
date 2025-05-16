import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { getConnectedUsersDataApi } from './api';
import { GetConnectedUsersApiResponse } from './model';

export const WAHA_FEATURE_KEY = 'wahaData';

export interface WahaState {
  connectedWabaAccounts: GetConnectedUsersApiResponse[];
}

export const initialWahaState: WahaState = {
  connectedWabaAccounts: [],
};

export const wahaSlice = createSlice({
  name: WAHA_FEATURE_KEY,
  initialState: initialWahaState,
  reducers: {
    clearConnectedWabaAccounts(state) {
      state.connectedWabaAccounts = [];
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      getConnectedUsersDataApi.endpoints.getConnectedUsersDataApi
        .matchFulfilled,
      (state, action) => {
        state.connectedWabaAccounts = action.payload;
      }
    );
  },
});

export const { clearConnectedWabaAccounts } = wahaSlice.actions;

// Selectors
export const getWahaState = (rootState: RootState): WahaState =>
  rootState[WAHA_FEATURE_KEY];

export const getAllConnectedWabaAccounts = createSelector(
  getWahaState,
  (state) => state.connectedWabaAccounts
);
