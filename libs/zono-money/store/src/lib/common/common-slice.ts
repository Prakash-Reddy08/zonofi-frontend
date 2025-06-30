import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { store } from '../root/ReduxStore.store';

export const COMMON_FEATURE_KEY = 'commonData';

export interface CommonDataState {
  searchKey: string;
}

export const initialCommonDataState: CommonDataState = {
  searchKey: '',
};

export const commonDataSlice = createSlice({
  name: COMMON_FEATURE_KEY,
  initialState: initialCommonDataState,
  reducers: {
    updateSearchKey: (state, action: PayloadAction<string>) => {
      state.searchKey = action.payload;
    },
    removeSearchKey: (state) => {
      state.searchKey = '';
    },
  },
});

export const commonDataReducer = commonDataSlice.reducer;

export const { updateSearchKey, removeSearchKey } = commonDataSlice.actions;

export const getCommonDataSliceState = (
  rootState: ReturnType<typeof store.getState>
): CommonDataState => rootState[COMMON_FEATURE_KEY];

export const getSearchKey = createSelector(
  getCommonDataSliceState,
  (state) => state.searchKey
);
