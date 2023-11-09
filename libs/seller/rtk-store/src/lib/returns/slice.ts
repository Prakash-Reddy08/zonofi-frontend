import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root';

export const RETURNS_FEATURE_KEY = 'returnsData';

interface ReturnsState {
  selectedCfa: {
    id: string;
    name: string;
  };
  selectedHeadDivision: {
    id: string;
    name: string;
  };
  selectedCategory: {
    id: string;
    name: string;
  };
  createReturnFromHome: boolean;
}

const initialReturnState: ReturnsState = {
  selectedCfa: { id: '', name: '' },
  selectedHeadDivision: { id: '', name: '' },
  selectedCategory: { id: '', name: '' },
  createReturnFromHome: false,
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
    updateSelectedHeadDivision(
      state,
      action: PayloadAction<{ id: string; name: string }>
    ) {
      state.selectedHeadDivision = action.payload;
    },
    updateSelectedCategory(
      state,
      action: PayloadAction<{ id: string; name: string }>
    ) {
      state.selectedCategory = action.payload;
    },
    updateCreateReturnFromHome(state, action: PayloadAction<boolean>) {
      state.createReturnFromHome = action.payload;
    },
  },
});

export const returnsReducer = returnsSlice.reducer;

export const {
  updateSelectedCfa,
  updateSelectedHeadDivision,
  updateSelectedCategory,
  updateCreateReturnFromHome,
} = returnsSlice.actions;

export const getReturnsSliceState = (rootState: RootState): ReturnsState =>
  rootState[RETURNS_FEATURE_KEY];

export const getSelectedCfa = createSelector(
  getReturnsSliceState,
  (state) => state.selectedCfa
);

export const getSelectedHeadDivision = createSelector(
  getReturnsSliceState,
  (state) => state.selectedHeadDivision
);

export const getSelectedCategory = createSelector(
  getReturnsSliceState,
  (state) => state.selectedCategory
);

export const getCreateReturnFromHome = createSelector(
  getReturnsSliceState,
  (state) => state.createReturnFromHome
);
