import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';

export const SIMULATOR_FEATURE_KEY = 'simulator';

interface SimulatorState {
  chatId?: string;
  localhostPort?: string;
  simulatorInviteId: string;
}

const initialSimulatorState: SimulatorState = {
  simulatorInviteId: '',
};

export const simulatorSlice = createSlice({
  name: SIMULATOR_FEATURE_KEY,
  initialState: initialSimulatorState,
  reducers: {
    updateChatId(state, action: PayloadAction<string>) {
      state.chatId = action.payload;
    },
    updateLocalhostPort(state, action: PayloadAction<string>) {
      state.localhostPort = action.payload;
    },
    updateSimulatorInviteId(state, action: PayloadAction<string>) {
      state.simulatorInviteId = action.payload;
    },
  },
});

export const { updateChatId, updateLocalhostPort, updateSimulatorInviteId } =
  simulatorSlice.actions;

export const simulatorSliceState = (rootState: RootState): SimulatorState =>
  rootState[SIMULATOR_FEATURE_KEY];

export const getChatId = createSelector(
  simulatorSliceState,
  (state) => state.chatId
);

export const getLocalhostPort = createSelector(
  simulatorSliceState,
  (state) => state.localhostPort
);

export const getSimulatorInviteId = createSelector(
  simulatorSliceState,
  (state) => state.simulatorInviteId
);
