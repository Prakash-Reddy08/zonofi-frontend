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

export interface CommsState {
  channels: { [channelId: string]: Channel };
  folders: { [folderId: string]: StoredFolder };
  currentChannelId: string;
}

export const initialCommsState: CommsState = {
  channels: {},
  folders: {},
  currentChannelId: '',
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

      const getFolders = (folders: Folder[] | undefined): Folder[] => {
        if (!folders) return [];
        return folders.flatMap((folder) => [
          folder,
          ...getFolders(folder.subFolders),
        ]);
      };

      const { folders, rootChannels } = action.payload;
      const allFolders = getFolders(folders);
      const storedFolders = allFolders.map(convertFolderToStoredFolder);
      const nestedChannels = allFolders.flatMap(
        (folder) => folder.channels || []
      );
      const allChannels = [...nestedChannels, ...rootChannels];

      state.folders = Object.fromEntries(
        storedFolders.map((folder) => [folder.id, folder])
      );
      state.channels = Object.fromEntries(
        allChannels.map((channel) => [channel.id, channel])
      );
    },
    updateFolders(state, action: PayloadAction<Folder[]>) {
      const folders = action.payload;
      folders.forEach((folder) => {
        const reqFldr = { ...state.folders?.[folder.id] };
        const updatedFldr = { ...reqFldr, ...folder };
        state.folders[folder.id] = updatedFldr as StoredFolder;
      });
    },
    addOrUpdateChannel(state, action: PayloadAction<Channel>) {
      const newChannel = action.payload;
      const channels = { ...state.channels };
      channels[newChannel.id] = newChannel;
      state.channels = channels;
    },
    addChannelMembers(
      state,
      action: PayloadAction<{ channelId: string; members: ChannelMembers }>
    ) {
      const { channelId, members } = action.payload;
      const channel = state.channels?.[channelId];
      channel.channelMembers = members;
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
      communicationApi.endpoints.getFolders.matchFulfilled,
      (state, action) => {
        commsSlice.caseReducers.updateFolders(state, action);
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
  },
});

export const {
  updateCurrentChannel,
  addChannelMembers,
  addOrUpdateChannel,
  updateFolders,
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
