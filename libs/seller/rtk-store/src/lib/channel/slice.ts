import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root';
import {
  Channel,
  ChannelListResponse,
  StoredFolder,
  Folder,
  ChannelMembers,
} from './model';
import { communicationApi } from './api';

export const COMMUNICATION_FEATURE_KEY = 'commsData';



interface ActionToastDataType {
  visibility: boolean;
  title: string;
  description: string;
}

export interface InviteChannelData {
  principalWorkspaceId: string;
  channelId: string;
  modalOpen: boolean;
}

export interface CommsState {
  channels: { [channelId: string]: Channel };
  folders: { [folderId: string]: StoredFolder };
  currentChannelId: string;
  actionToastData: ActionToastDataType;
  inviteChannelData: InviteChannelData;
}

export const initialCommsState: CommsState = {
  channels: {},
  folders: {},
  currentChannelId: '',
  inviteChannelData: {
    principalWorkspaceId: '',
    channelId: '',
    modalOpen: false,
  },
  actionToastData: {
    visibility: false,
    title: '',
    description: '',
  },
};

export const commsSlice = createSlice({
  name: COMMUNICATION_FEATURE_KEY,
  initialState: initialCommsState,
  reducers: {
    updateCurrentChannel(state, action: PayloadAction<string>) {
      state.currentChannelId = action.payload;
    },
    addChannelsAndFolders(state, action: PayloadAction<ChannelListResponse>) {
      const convertFolderToStoredFolder = (folder: Folder): StoredFolder => ({
        ...folder,
        channels: folder.channels?.map((channel) => channel.id) || [],
        subFolders: folder.subFolders?.map(convertFolderToStoredFolder),
      });

      const getFolders = (
        folders: Folder[] | undefined,
        parentId: string | null = null
      ): Folder[] => {
        if (!folders) return [];

        return folders.flatMap((folder) => [
          { ...folder, parentId },
          ...getFolders(folder.subFolders, folder.id),
        ]);
      };

      const { folders, rootChannels } = action.payload;
      const allFolders = getFolders(folders);
      const storedFolders = allFolders.map(convertFolderToStoredFolder);
      const nestedChannels = allFolders.flatMap(
        (folder) => folder.channels || []
      );
      const allChannels = [...nestedChannels, ...rootChannels];

      allChannels.forEach((channel) => {
        if (state.channels[channel.id]) {
          state.channels[channel.id] = {
            ...state.channels[channel.id],
            ...channel,
          };
        } else {
          state.channels[channel.id] = channel;
        }
      });

      state.folders = Object.fromEntries(
        storedFolders.map((folder) => [folder.id, folder])
      );
    },
    updateFolders(state, action: PayloadAction<Folder[]>) {
      const folders = action.payload;
      folders.forEach((folder) => {
        const reqFldr = { ...state.folders?.[folder?.id] };
        const updatedFldr = { ...reqFldr, ...folder };
        state.folders[folder?.id] = updatedFldr as StoredFolder;
      });
    },

    updateActionToastData(state, action: PayloadAction<ActionToastDataType>) {
      state.actionToastData = action.payload;
    },
    updateInviteChannelData(state, action: PayloadAction<InviteChannelData>) {
      state.inviteChannelData = action.payload;
    },
    updateActionToastDataVisibility(state, action: PayloadAction<boolean>) {
      const tempData = state.actionToastData;

      state.actionToastData = { ...tempData, visibility: action.payload };
    },

    upsertChannel(state, action: PayloadAction<Partial<Channel>>) {
      const updatedChannel = action.payload;

      if (typeof updatedChannel.id !== 'undefined') {
        const existingChannel = state.channels[updatedChannel.id];

        if (existingChannel) {
          state.channels[updatedChannel.id] = {
            ...existingChannel,
            ...updatedChannel,
          };
        } else {
          state.channels[updatedChannel.id] = updatedChannel as Channel;
        }
      }
    },
    addChannelMembers(
      state,
      action: PayloadAction<{ channelId: string; members: ChannelMembers }>
    ) {
      const { channelId, members } = action.payload;
      const channel = state.channels?.[channelId];
      channel.channelMembers = members;
    },
    removeChannel(state, action: PayloadAction<string>) {
      const channelId = action.payload;
      const allChannels = Object.entries({ ...state.channels });
      const filteredChannels = allChannels.filter(
        ([key, _v]) => key !== channelId
      );
      state.channels = Object.fromEntries(filteredChannels);
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      communicationApi.endpoints.getChannels.matchFulfilled,
      (state, action) => {
        commsSlice.caseReducers.addChannelsAndFolders(state, action);
      }
    );
    builder.addMatcher(
      communicationApi.endpoints.getChannelDetails.matchFulfilled,
      (state, action) => {
        const { id, customers, teamMembers } = action.payload;
        const payload = {
          ...action,
          payload: { channelId: id, members: { customers, teamMembers } },
        };
        commsSlice.caseReducers.addChannelMembers(state, payload);
      }
    );
    builder.addMatcher(
      communicationApi.endpoints.deleteChannelV2.matchFulfilled,
      (state, action) => {
        const channelId = action.meta.arg.originalArgs.channelId;
        const payload = {
          ...action,
          payload: channelId,
        };
        commsSlice.caseReducers.removeChannel(state, payload);
        const newChannelId = Object.keys(state.channels)[0];
        const newPayload = {
          ...action,
          payload: newChannelId,
        };
        commsSlice.caseReducers.updateCurrentChannel(state, newPayload);
      }
    );
    builder.addMatcher(
      communicationApi.endpoints.leaveChannel.matchFulfilled,
      (state, action) => {
        const channelId = action.meta.arg.originalArgs.channelId;
        const payload = {
          ...action,
          payload: channelId,
        };
        commsSlice.caseReducers.removeChannel(state, payload);
        const newChannelId = Object.keys(state.channels)[0];
        const newPayload = {
          ...action,
          payload: newChannelId,
        };
        commsSlice.caseReducers.updateCurrentChannel(state, newPayload);
      }
    );
  },
});

export const {
  updateCurrentChannel,
  addChannelMembers,
  upsertChannel,
  updateFolders,
  updateActionToastData,
  updateActionToastDataVisibility,
  updateInviteChannelData,
} = commsSlice.actions;

export const getCommsSliceState = (rootState: RootState): CommsState =>
  rootState[COMMUNICATION_FEATURE_KEY];

export const getCurrentChannelId = createSelector(
  getCommsSliceState,
  (state) => state.currentChannelId
);

export const getAllChannels = createSelector(
  getCommsSliceState,
  (state) => state.channels
);

export const getAllFolders = createSelector(
  getCommsSliceState,
  (state) => state.folders
);

export const getCurrentChannel = createSelector(
  getCommsSliceState,
  (state) => state?.channels?.[state.currentChannelId]
);

export const getActionToastData = createSelector(
  getCommsSliceState,
  (state) => state?.actionToastData
);

export const getInviteChannelData = createSelector(
  getCommsSliceState,
  (state) => state?.inviteChannelData
);