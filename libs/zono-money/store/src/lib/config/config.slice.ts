import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root/root-types';

export const CONFIG_FEATURE_KEY = 'configData';

export interface ConfigState {
  isSideDrawerOpen: boolean;
}

export const initialConfigState: ConfigState = {
  isSideDrawerOpen: false,
};

export const configSlice = createSlice({
  name: CONFIG_FEATURE_KEY,
  initialState: initialConfigState,
  reducers: {
    updateIsSideDrawerOpen: (state, action: PayloadAction<boolean>) => {
      state.isSideDrawerOpen = action.payload;
    },
  },
});

export const { updateIsSideDrawerOpen } = configSlice.actions;

export const getConfigSliceState = (rootState: RootState): ConfigState =>
  rootState[CONFIG_FEATURE_KEY];

export const getIsSideDrawerOpen = createSelector(
  getConfigSliceState,
  (state) => state.isSideDrawerOpen
);
