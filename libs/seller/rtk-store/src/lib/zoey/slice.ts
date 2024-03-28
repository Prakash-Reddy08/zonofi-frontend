import { createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root';

export const ZOEY_FEATURE_KEY = 'zoey';

interface initialZoeyState {
  zoeyDrawerIsOpen: boolean;
}

export const initialZoeyState: initialZoeyState = {
  zoeyDrawerIsOpen: false,
};

export const zoeySlice = createSlice({
  name: ZOEY_FEATURE_KEY,
  initialState: initialZoeyState,
  reducers: {
    openZoeyDrawer(state) {
      state.zoeyDrawerIsOpen = true;
    },
    closeZoeyDrawer(state) {
      state.zoeyDrawerIsOpen = false;
    },
  },
});

export const { openZoeyDrawer, closeZoeyDrawer } = zoeySlice.actions;

export const getZoeySliceState = (rootState: RootState): initialZoeyState =>
  rootState[ZOEY_FEATURE_KEY];

export const getZoeyDrawerIsOpen = createSelector(
  getZoeySliceState,
  (state) => state.zoeyDrawerIsOpen
);
