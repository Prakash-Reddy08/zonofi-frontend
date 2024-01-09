import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { Channel, EditMessage } from './model';
import { communicationApi } from './api';

export const COMMUNICATION_FEATURE_KEY = 'commsData';
type channelsResponseKey = 'folders' | 'rootChannels';
export interface CommsState {
  currentChannel: Channel;
  editMessage: { isEdit: boolean; message?: EditMessage };
  channelsListData: Record<channelsResponseKey, any>;
  foldersListData: any[];
  channelDetailsMapData: Record<any, any>;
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
  channelsListData: { folders: [], rootChannels: [] },
  foldersListData: [],
  channelDetailsMapData: {},
};

export const commsSlice = createSlice({
  name: COMMUNICATION_FEATURE_KEY,
  initialState: initialCommsState,
  reducers: {
    updateCurrentChannel(state, action: PayloadAction<any>) {
      state.currentChannel = action.payload || initialCommsState.currentChannel;
    },
    updateEditMessage(
      state,
      action: PayloadAction<{ isEdit: boolean; message?: EditMessage }>
    ) {
      state.editMessage = action.payload;
    },
    updateChannelsListData(state, action: PayloadAction<any>) {
      state.channelsListData = action.payload;
    },
    updateFoldersListData(state, action: PayloadAction<any>) {
      state.foldersListData = action.payload;
    },
    updateChanelDetailsMapData(state, action: PayloadAction<any>) {
      state.channelDetailsMapData = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      communicationApi.endpoints.getChannels.matchFulfilled,
      (state, action) => {
        commsSlice.caseReducers.updateChannelsListData(state, action);
      }
    );
    builder.addMatcher(
      communicationApi.endpoints.getFolders.matchFulfilled,
      (state, action) => {
        commsSlice.caseReducers.updateFoldersListData(state, action);
      }
    );
  },
});

export const {
  updateCurrentChannel,
  updateEditMessage,
  updateChanelDetailsMapData,
} = commsSlice.actions;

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

export const getChannelsListData = createSelector(
  getCommsSliceState,
  (state) => state.channelsListData
);

export const getFoldersListData = createSelector(
  getCommsSliceState,
  (state) => state.foldersListData
);

export const getChannelDetailsMapData = createSelector(
  getCommsSliceState,
  (state) => state.channelDetailsMapData
);