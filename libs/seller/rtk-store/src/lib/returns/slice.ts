import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root';

export const RETURNS_FEATURE_KEY = 'returnsData';

interface ReturnsState {
  selectedCfa: {
    id: string;
    name: string;
  };
}

const initialReturnState: ReturnsState = {
  selectedCfa: { id: '', name: '' },
};

export const returnsSlice = createSlice({
  name: RETURNS_FEATURE_KEY,
  initialState: initialReturnState,
  reducers: {
    updateSelectedCfa(
      state,
      action: PayloadAction<{ id: string; name: string }>
    ) {
      state.selectedCfa = action.payload;
    },
  },
});

export const returnsReducer = returnsSlice.reducer;

export const { updateSelectedCfa } = returnsSlice.actions;

export const getReturnsSliceState = (rootState: RootState): ReturnsState =>
  rootState[RETURNS_FEATURE_KEY];

export const getSelectedCfa = createSelector(
  getReturnsSliceState,
  (state) => state.selectedCfa
);
