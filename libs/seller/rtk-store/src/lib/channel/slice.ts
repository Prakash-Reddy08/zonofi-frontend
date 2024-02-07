import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root';
import {
  ChannelListResponse,
  StoredFolder,
  Folder,
  ChannelDetails,
  ChannelTypeEnum,
} from './model';
import { communicationApi } from './api';
import { MultiToastType, UnreadMessageCount } from '@zonofi/shared';
import {
  updateChannelListForSearchQueryHelper,
  updateChannelListForUnreadHelper,
} from './helpers';

export const COMMUNICATION_FEATURE_KEY = 'commsData';

export interface ActionToastDataType {
  visibility: boolean;
  title: string;
  description: string;
  type: MultiToastType;
}

interface UpdateChannelListForUnreadParams {
  switchValue: boolean;
  unReadMessagesCount: Record<string, UnreadMessageCount>;
}

export interface InviteChannelData {
  principalWorkspaceId: string;
  channelId: string;
  modalOpen: boolean;
}

export interface CommsState {
  channels: Record<string, ChannelDetails>;
  appChannels: Record<string, ChannelDetails>;
  folders: Record<string, StoredFolder>;
  currentChannelId: string;
  actionToastData: ActionToastDataType;
  inviteChannelData: InviteChannelData;
  channelListSearchQuery: string;
  tempFolderData: Record<string, StoredFolder>;
  isUnreadSwitchEnabled: boolean;
  channelMemberRoleLoader: boolean;
  threads: Record<string, ChannelDetails>;
  tempThreadsData: Record<string, ChannelDetails>;
  threadListSearchQuery: string;
  isCreateNewThread: boolean;
}

export const initialCommsState: CommsState = {
  channels: {},
  appChannels: {},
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
    type: MultiToastType.SUCCESS,
  },
  threads: {},
  tempThreadsData: {},
  threadListSearchQuery: '',
  isCreateNewThread: false,
};

export const commsSlice = createSlice({
  name: COMMUNICATION_FEATURE_KEY,
  initialState: initialCommsState,
  reducers: {
    updateCurrentChannel(state, action: PayloadAction<string>) {
      state.currentChannelId = action.payload;
    },
    updateChannelListForUnread(
      state,
      action: PayloadAction<UpdateChannelListForUnreadParams>
    ) {
      const data: { folders: Record<string, StoredFolder> } = {
        folders: state.tempFolderData,
      };

      const searchResults: Record<string, StoredFolder> =
        updateChannelListForUnreadHelper({
          commsState: state,
          folderData: data,
          unreadMessagesCount: action.payload.unReadMessagesCount,
        });

      state.folders = searchResults;
      state.isUnreadSwitchEnabled = true;
    },
    resetUpdateChannelListForUnread(state) {
      state.folders = state.tempFolderData;
      state.isUnreadSwitchEnabled = false;
    },
    updateChannelListSearchQuery(state, action: PayloadAction<string>) {
      const data: { folders: Record<string, StoredFolder> } = {
        folders: state.tempFolderData,
      };
      const query = action.payload;
      const searchResults: Record<string, StoredFolder> =
        updateChannelListForSearchQueryHelper({
          commsState: state,
          folderData: data,
          searchQuery: query,
        });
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
        const targetState =
          channel.type === 'app' ? state.appChannels : state.channels;

        if (targetState[channel.id]) {
          targetState[channel.id] = {
            ...targetState[channel.id],
            ...channel,
          };
        } else {
          targetState[channel.id] = channel as unknown as ChannelDetails;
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
    upsertChannel(
      state,
      action: PayloadAction<Record<string, Partial<ChannelDetails>>>
    ) {
      const data = action.payload;

      for (const cId in data) {
        const newData = data[cId];
        const { type, channelType } = newData;
        const targetState =
          type === ChannelTypeEnum.APP
            ? state.appChannels
            : [type, channelType].includes(ChannelTypeEnum.THREAD)
            ? state.threads
            : state.channels;

        const oldData = targetState[cId];
        targetState[cId] = oldData
          ? { ...oldData, ...newData }
          : (newData as ChannelDetails);
      }

      state.tempThreadsData = state.threads;
    },
    updateThreadListSearchQuery(state, action: PayloadAction<string>) {
      const keywordToFilter = action.payload;
      const tempThreadsData = state.tempThreadsData;

      // Filter the threads based on the description
      const filteredThreads = Object.keys(tempThreadsData).reduce(
        (result: Record<string, ChannelDetails>, threadId) => {
          const description = tempThreadsData[threadId]?.description;
          if (
            description &&
            description?.toLowerCase().includes(keywordToFilter.toLowerCase())
          ) {
            result[threadId] = tempThreadsData[threadId];
          }
          return result;
        },
        {}
      );
      state.threads = filteredThreads;
      state.threadListSearchQuery = action.payload;
    },
    removeChannel(state, action: PayloadAction<string>) {
      const channelId = action.payload;
      const allChannels = Object.entries({ ...state.channels });
      const filteredChannels = allChannels.filter(
        ([key, _v]) => key !== channelId
      );
      state.channels = Object.fromEntries(filteredChannels);
      const newChannelId = Object.keys(state.channels)[0];
      state.currentChannelId = newChannelId;
    },
    updateIsCreateNewThread(state, action: PayloadAction<boolean>) {
      state.isCreateNewThread = action.payload;
    },
    clearAllChannelData(state) {
      state.channels = {};
      state.appChannels = {};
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
        type: MultiToastType.SUCCESS,
      };
      state.threads = {};
      state.tempThreadsData = {};
      state.threadListSearchQuery = '';
      state.isCreateNewThread = false;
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
        const { id } = action.payload;
        const payload = {
          ...action,
          payload: { [id]: action.payload },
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
  removeChannel,
  updateThreadListSearchQuery,
  updateIsCreateNewThread,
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
  (state) =>
    ({ ...state.channels, ...state.appChannels, ...state.threads }[
      state.currentChannelId
    ])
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

export const getAllAppChannels = createSelector(
  getCommsSliceState,
  (state) => state?.appChannels
);

export const getAllThreads = createSelector(
  getCommsSliceState,
  (state) => state.threads
);

export const getThreadListSearchQuery = createSelector(
  getCommsSliceState,
  (state) => state?.threadListSearchQuery
);

export const getAllChannelsAndThreads = createSelector(
  getCommsSliceState,
  (state) => ({ ...state.channels, ...state.appChannels, ...state.threads })
);

export const getIsCreateNewThread = createSelector(
  getCommsSliceState,
  (state) => state.isCreateNewThread
);
