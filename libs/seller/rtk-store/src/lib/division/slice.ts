import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { Division, DivisionResponse } from './model';
import { RootState } from '../root';

export const DIVISION_FEATURE_KEY = 'divisionData';

export interface DivisionDataState {
  divisionData: DivisionResponse;
}

export const initialDivisionState: DivisionDataState = {
  divisionData: {
    divisions: [],
    status: '',
    statusCode: 0,
  },
};

export const divisionSlice = createSlice({
  name: DIVISION_FEATURE_KEY,
  initialState: initialDivisionState,
  reducers: {
    updateDivisionData(state, action: PayloadAction<DivisionResponse>) {
      state.divisionData = action.payload;
    },
  },
});

export const divisionReducer = divisionSlice.reducer;

export const { updateDivisionData } = divisionSlice.actions;

export const getDivisionSliceState = (
  rootState: RootState
): DivisionDataState => rootState[DIVISION_FEATURE_KEY];

export const getDivisionListData = createSelector(
  getDivisionSliceState,
  (state) => state.divisionData
);
