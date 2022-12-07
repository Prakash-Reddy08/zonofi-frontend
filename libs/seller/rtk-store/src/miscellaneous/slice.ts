import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { Miscellaneous } from './model';

export const SLICE_FEATURE_KEY = 'miscellaneous';

export const initialMiscellanousState: Miscellaneous = {
  firebaseFCMToken: '',
};

export const miscellaneousSlice = createSlice({
  name: SLICE_FEATURE_KEY,
  initialState: initialMiscellanousState,
  reducers: {
    storeFCMToken(state, action: PayloadAction<string>) {
      state.firebaseFCMToken = action.payload;
    },
  },
});

export const miscellaneousReducer = miscellaneousSlice.reducer;

export const { storeFCMToken } = miscellaneousSlice.actions;

export const getMiscellaneousSliceState = (
  rootState: RootState
): Miscellaneous => rootState[SLICE_FEATURE_KEY];

export const getFCMToken = createSelector(
  getMiscellaneousSliceState,
  (state) => state.firebaseFCMToken
);
