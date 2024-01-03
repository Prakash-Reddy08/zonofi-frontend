import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { Channel, EditMessage } from './model';

export const COMMUNICATION_FEATURE_KEY = 'commsData';

export interface CommsState {
  currentChannel: Channel;
  editMessage: { isEdit: boolean; message?: EditMessage };
}

export const initialCommsState: CommsState = {
  currentChannel: {
    id: '',
    createdAt: '',
    updatedAt: '',
    channelName: '',
    linkedWorkspaceId: null,
    accessType: '',
    profilePic: null,
    updatedBy: null,
    workspaceId: '',
    description: null,
    ownerId: null,
    appId: '',
    type: '',
    customerId: null,
    folderId: null,
  },
  editMessage: {
    isEdit: false,
    message: undefined,
  },
};

export const commsSlice = createSlice({
  name: COMMUNICATION_FEATURE_KEY,
  initialState: initialCommsState,
  reducers: {
    updateCurrentChannel(state, action: PayloadAction<Channel>) {
      state.currentChannel = action.payload;
    },
    updateEditMessage(
      state,
      action: PayloadAction<{ isEdit: boolean; message?: EditMessage }>
    ) {
      state.editMessage = action.payload;
    },
  },
});

export const { updateCurrentChannel, updateEditMessage } = commsSlice.actions;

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

export const getEditMessage = createSelector(
  getCommsSliceState,
  (state) => state.editMessage
);
