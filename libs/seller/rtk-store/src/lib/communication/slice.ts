import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { Channel } from './model';

export const COMMUNICATION_FEATURE_KEY = 'commsData';

export interface CommsState {
  currentChannel: Channel;
}

export const initialCommsState: CommsState = {
  currentChannel: {
    channelName: '',
    workspaceId: '',
    accessType: '',
    channelType: '',
    folderId: null,
    customerId: null,
    id: '',
    createdDate: null,
    updatedDate: null,
    isDefault: null,
  },
};

export const commsSlice = createSlice({
  name: COMMUNICATION_FEATURE_KEY,
  initialState: initialCommsState,
  reducers: {
    updateCurrentChannel(state, action: PayloadAction<Channel>) {
      state.currentChannel = action.payload;
    },
  },
});

export const { updateCurrentChannel } = commsSlice.actions;

export const getCommsSliceState = (rootState: RootState): CommsState =>
  rootState[COMMUNICATION_FEATURE_KEY];

export const getCurrentChannelId = createSelector(
  getCommsSliceState,
  (state) => state.currentChannel?.id
);

export const getCurrentChannel = createSelector(
  getCommsSliceState,
  (state) => state.currentChannel
);
