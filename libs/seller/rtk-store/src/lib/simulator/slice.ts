import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';

export const SIMULATOR_FEATURE_KEY = 'simulator';

interface SimulatorState {
  apiCallReady?: boolean;
  localhostPort?: string;
}

const initialSimulatorState: SimulatorState = {
  apiCallReady: false,
};

export const simulatorSlice = createSlice({
  name: SIMULATOR_FEATURE_KEY,
  initialState: initialSimulatorState,
  reducers: {
    updateApiCallReady(state, action: PayloadAction<boolean>) {
      state.apiCallReady = action.payload;
    },
    updateLocalhostPort(state, action: PayloadAction<string>) {
      state.apiCallReady = true;
      state.localhostPort = action.payload;
    },
  },
});

export const { updateApiCallReady, updateLocalhostPort } =
  simulatorSlice.actions;

export const simulatorSliceState = (rootState: RootState): SimulatorState =>
  rootState[SIMULATOR_FEATURE_KEY];

export const getApiCallReady = createSelector(
  simulatorSliceState,
  (state) => state.apiCallReady
);

export const getLocalhostPort = createSelector(
  simulatorSliceState,
  (state) => state.localhostPort
);
