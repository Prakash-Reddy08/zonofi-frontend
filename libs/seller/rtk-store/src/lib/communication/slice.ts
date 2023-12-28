import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root';

export const COMMUNICATION_FEATURE_KEY = 'commsData';

export interface CommsState {
  currentChannelId: string;
  currentChannelName: string;
}

export const initialCommsState: CommsState = {
  currentChannelId: '',
  currentChannelName: '',
};

export const commsSlice = createSlice({
  name: COMMUNICATION_FEATURE_KEY,
  initialState: initialCommsState,
  reducers: {
    updateCurrentChannel(state, action: PayloadAction<string>) {
      state.currentChannelId = action.payload;
    },
    updateCurrentChannelName(state, action: PayloadAction<string>) {
      state.currentChannelName = action.payload;
    },
  },
});

export const { updateCurrentChannel, updateCurrentChannelName } =
  commsSlice.actions;

export const getCommsSliceState = (rootState: RootState): CommsState =>
  rootState[COMMUNICATION_FEATURE_KEY];

export const getCurrentChannelId = createSelector(
  getCommsSliceState,
  (state) => state.currentChannelId
);

export const getCurrentChannelName = createSelector(
  getCommsSliceState,
  (state) => state.currentChannelName
);