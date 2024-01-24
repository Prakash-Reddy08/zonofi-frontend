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
  channelListSearchQuery: string;
  tempFolderData: { [folderId: string]: StoredFolder };
  isUnreadSwitchEnabled: boolean;
  channelMemberRoleLoader: boolean;
}

export const initialCommsState: CommsState = {
  channels: {},
  folders: {},
  currentChannelId: '',
  channelListSearchQuery: '',
  tempFolderData: {},
  isUnreadSwitchEnabled: false,
  channelMemberRoleLoader: false,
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
    updateChannelListForUnread(state, action: PayloadAction<boolean>) {
      function searchByName(data: {
        folders: Record<string, StoredFolder>;
      }): Record<string, StoredFolder> {
        const results: Record<string, StoredFolder> = {};
        state.isUnreadSwitchEnabled = true;

        function searchItems(items: StoredFolder[], parentId?: string | null) {
          for (const item of items) {
            // Check if the item name matches the query
            // const unReadMessagesCountExist = item.name
            //   .toLowerCase()
            //   .includes(query.toLowerCase());
            // If the item name matches or it's a channel and matches, include it
            if (
              item.channels &&
              item.channels.some(
                (channel) => state.channels[channel].unReadMessagesCount > 0
              )
            ) {
              results[item.id] = {
                ...item,
                channels: item.channels?.filter(
                  (channel) => state.channels[channel].unReadMessagesCount > 0
                ),
              };
            }

            // If the item has channels, check if any channel matches the query
            if (item.channels && item.channels.length > 0) {
              const matchingChannels = item.channels.filter(
                (channel) => state.channels[channel].unReadMessagesCount > 0
              );
              if (matchingChannels.length > 0) {
                results[item.id] = { ...item, channels: matchingChannels };
              }
            }

            // If the item has subfolders, search for matches inside
            if (item.subFolders && item.subFolders.length > 0) {
              const isThisParentHasMatchingSubChannels = item.subFolders.some(
                (subfolder) => {
                  if (
                    subfolder?.channels &&
                    subfolder.channels.some(
                      (channel) =>
                        state.channels[channel].unReadMessagesCount > 0
                    )
                  ) {
                    return true;
                  }
                  return false;
                }
              );
              if (isThisParentHasMatchingSubChannels) {

                 const matchingChannels =
                   item.channels &&
                   item.channels.filter(
                     (channel) =>
                       state.channels[channel].unReadMessagesCount > 0
                   );
                results[item.id] = {
                  ...item,
                  channels: matchingChannels,
                  subFolders: item.subFolders?.filter((subfolder) => {
                    if (
                      subfolder?.channels &&
                      subfolder.channels.some(
                        (channel) =>
                          state.channels[channel].unReadMessagesCount > 0
                      )
                    ) {
                      return true;
                    }
                    return false;
                  }),
                };
              }
            }

            // Include parent folders in the results with parentId preserved
            if (parentId && results[parentId]) {
              results[item.id] = { ...item, parentId };
            }
          }
        }

        const foldersArray = Object.values(data.folders);
        searchItems(foldersArray);

        return results;
      }

      // Example usage:
      const data: { folders: Record<string, StoredFolder> } = {
        folders: state.tempFolderData,
      };
      const query = action.payload; // replace with your search query
      const searchResults: Record<string, StoredFolder> = searchByName(data);
      console.log(searchResults);
      console.log(searchResults);
      state.folders = searchResults;
    },
    resetUpdateChannelListForUnread(state) {
      state.folders = state.tempFolderData;
      state.isUnreadSwitchEnabled = false;
    },
    updateChannelListSearchQuery(state, action: PayloadAction<string>) {
      function searchByName(
        data: { folders: Record<string, StoredFolder> },
        query: string
      ): Record<string, StoredFolder> {
        const results: Record<string, StoredFolder> = {};

        function searchItems(items: StoredFolder[], parentId?: string | null) {
          for (const item of items) {
            // Check if the item name matches the query
            const itemNameMatches = item.name
              .toLowerCase()
              .includes(query.toLowerCase());

            // If the item name matches or it's a channel and matches, include it
            if (
              itemNameMatches ||
              (item.channels &&
                item.channels.some((channel) =>
                  state.channels[channel].channelName
                    .toLowerCase()
                    .includes(query.toLowerCase())
                ))
            ) {
              results[item.id] = {
                ...item,
                channels: item.channels?.filter((channel) =>
                  state.channels[channel].channelName
                    .toLowerCase()
                    .includes(query.toLowerCase())
                ),
              };
            }

            // If the item has channels, check if any channel matches the query
            if (item.channels && item.channels.length > 0) {
              const matchingChannels = item.channels.filter((channel) =>
                state.channels[channel].channelName
                  .toLowerCase()
                  .includes(query.toLowerCase())
              );
              if (matchingChannels.length > 0) {
                results[item.id] = { ...item, channels: matchingChannels };
              }
            }

            // If the item has sub folders, check if any subfolder matches the query
            if (item.subFolders && item.subFolders.length > 0) {
              const matchingSubfolders = item.subFolders.filter((subfolder) =>
                subfolder.name.toLowerCase().includes(query.toLowerCase())
              );
              if (matchingSubfolders.length > 0) {
                results[item.id] = { ...item, subFolders: matchingSubfolders };
              }
            }

            // If the item has subfolders, search for matches inside
            if (item.subFolders && item.subFolders.length > 0) {
              const isThisParentHasMatchingSubChannels = item.subFolders.some(
                (subfolder) => {
                  if (
                    subfolder?.channels &&
                    subfolder.channels.some((channel) =>
                      state.channels[channel].channelName
                        .toLowerCase()
                        .includes(query.toLowerCase())
                    )
                  ) {
                    return true;
                  }
                  return false;
                }
              );
              if (isThisParentHasMatchingSubChannels) {
                 const matchingChannels =
                   item.channels &&
                   item.channels.filter((channel) =>
                     state.channels[channel].channelName
                       .toLowerCase()
                       .includes(query.toLowerCase())
                   );
                results[item.id] = {
                  ...item,
                  channels: matchingChannels,
                  subFolders: item.subFolders?.filter((subfolder) => {
                    if (
                      subfolder?.channels &&
                      subfolder.channels.some((channel) =>
                        state.channels[channel].channelName
                          .toLowerCase()
                          .includes(query.toLowerCase())
                      )
                    ) {
                      return true;
                    }
                    return false;
                  }),
                };
              }
            }

            // Include parent folders in the results with parentId preserved
            if (parentId && results[parentId]) {
              results[item.id] = { ...item, parentId };
            }
          }
        }

        const foldersArray = Object.values(data.folders);
        searchItems(foldersArray);

        return results;
      }

      // Example usage:
      const data: { folders: Record<string, StoredFolder> } = {
        folders: state.tempFolderData,
      };
      const query = action.payload; // replace with your search query
      const searchResults: Record<string, StoredFolder> = searchByName(
        data,
        query
      );
      console.log(searchResults);
      console.log(searchResults);
      state.folders = searchResults;
      state.channelListSearchQuery = action.payload;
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
      state.tempFolderData = state.folders;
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
    updateChannelMemberRoleLoader(state, action: PayloadAction<boolean>) {
      state.channelMemberRoleLoader = action.payload;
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
    removeChannel(state, action: PayloadAction<string>) {
      const channelId = action.payload;
      const allChannels = Object.entries({ ...state.channels });
      const filteredChannels = allChannels.filter(
        ([key, _v]) => key !== channelId
      );
      state.channels = Object.fromEntries(filteredChannels);
    },
    clearAllChannelData(state) {
      state.channels = {};
      state.folders = {};
      state.currentChannelId = '';
      state.channelListSearchQuery = '';
      state.tempFolderData = {};
      state.inviteChannelData = {
        principalWorkspaceId: '',
        channelId: '',
        modalOpen: false,
      };
      state.actionToastData = {
        visibility: false,
        title: '',
        description: '',
      };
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
          payload: { id, channelMembers: { customers, teamMembers } },
        };
        commsSlice.caseReducers.upsertChannel(state, payload);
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
  upsertChannel,
  updateFolders,
  updateActionToastData,
  updateActionToastDataVisibility,
  updateInviteChannelData,
  updateChannelListSearchQuery,
  clearAllChannelData,
  updateChannelListForUnread,
  resetUpdateChannelListForUnread,
  updateChannelMemberRoleLoader,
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

export const getChannelListSearchQuery = createSelector(
  getCommsSliceState,
  (state) => state?.channelListSearchQuery
);

export const getIsUnreadSwitchEnabled = createSelector(
  getCommsSliceState,
  (state) => state?.isUnreadSwitchEnabled
);

export const getChannelMemberRoleLoader = createSelector(
  getCommsSliceState,
  (state) => state?.channelMemberRoleLoader
);

