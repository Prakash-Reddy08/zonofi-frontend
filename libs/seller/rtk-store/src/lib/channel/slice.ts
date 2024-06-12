import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root';
import {
  ChannelListResponse,
  StoredFolder,
  Folder,
  ChannelDetails,
  WhatsappTemplateData,
  ChannelTypeEnum,
  CommonThreadsResponse,
} from './model';
import { communicationApi } from './api';
import {
  updateChannelListForSearchQueryHelper,
  updateChannelListForUnreadHelper,
  getChannelsAndFolders,
} from './helpers';
import _, { isNull, isUndefined } from 'lodash';
import { MessageAction, MessagePayload } from '../message';
import { MessageType, MultiToastType, UnreadMessageCount } from '../helpers';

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

interface OrderDrawerState {
  state: boolean;
  orderId: number;
  customerId: string;
}

interface SelectedMessageData {
  channel: string;
  message: MessagePayload;
  actions: MessageAction;
  timetoken: string;
}

export interface RecentThreadSearcList {
  channelId: string;
  firstDesc: string;
  secondDesc?: string;
  thirdDesc?: string;
}

export interface CommsState {
  channels: Record<string, ChannelDetails>;
  appChannels: Record<string, ChannelDetails>;
  waChannels: Record<string, ChannelDetails>;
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
  isThreadOpenSwitch: boolean;
  viewOrderDrawer: OrderDrawerState;
  threadTabNavigationValue: ChannelTypeEnum;
  replyingToMessage: MessagePayload | undefined;
  selectedMessageData: SelectedMessageData;
  whatsappTemplateData: WhatsappTemplateData[];
  logInTracked: boolean;
  isSessionStarted: boolean;
  zoai: Record<string, ChannelDetails>;
  commonThreads: CommonThreadsResponse;
  recentThreadSearchList :RecentThreadSearcList[];
}

export const initialCommsState: CommsState = {
  channels: {},
  appChannels: {},
  waChannels: {},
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
  isThreadOpenSwitch: false,
  viewOrderDrawer: {
    state: false,
    orderId: 0,
    customerId: '',
  },
  threadTabNavigationValue: ChannelTypeEnum.CUSTOMERTHREAD,
  replyingToMessage: undefined,
  selectedMessageData: {
    channel: '',
    message: {
      cId: '',
      sId: '',
      type: MessageType.CUSTOMER_NOT_FOUND,
      _id: '',
      cAt: 0,
      chnType: '',
      _v: 0,
    },
    actions: {},
    timetoken: '',
  },
  whatsappTemplateData: [],
  logInTracked: false,
  isSessionStarted: false,
  zoai: {},
  commonThreads: {
    channels: [],
  },
  recentThreadSearchList:[]
};

export const commsSlice = createSlice({
  name: COMMUNICATION_FEATURE_KEY,
  initialState: initialCommsState,
  reducers: {
    addRecentThreadSearchList(state, action: PayloadAction<RecentThreadSearcList[]>) {
      state.recentThreadSearchList = action.payload
    },
    updateCurrentChannel(state, action: PayloadAction<string>) {
      state.currentChannelId = action.payload;
      state.viewOrderDrawer = {
        state: false,
        orderId: 0,
        customerId: '',
      };
      state.replyingToMessage = undefined;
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
      const { folders, channels } = getChannelsAndFolders(action.payload);

      channels.forEach((channel) => {
        const targetState =
          channel.channelSubType === 'WA'
            ? state.waChannels
            : channel.type === 'app'
            ? state.appChannels
            : state.channels;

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
        folders.map((folder) => [folder.id, folder])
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
    updateThreadTabNavigationValue(
      state,
      action: PayloadAction<ChannelTypeEnum>
    ) {
      state.threadTabNavigationValue = action.payload;
    },
    updateIsSessionStarted(state, action: PayloadAction<boolean>) {
      state.isSessionStarted = action.payload;
    },

    upsertChannel(
      state,
      action: PayloadAction<Record<string, Partial<ChannelDetails>>>
    ) {
      const data = action.payload;

      for (const cId in data) {
        const oldData = {
          ...state.channels,
          ...state.appChannels,
          ...state.waChannels,
          ...state.threads,
          ...state.zoai,
        }[cId];
        const newData = data[cId];
        const updatedData = { ...(oldData || {}), ...newData };
        if (updatedData.channelType === 'C')
          updatedData.type = ChannelTypeEnum.CUSTOMERTHREAD;
        const { type, channelType, channelName, channelSubType } = updatedData;

        const targetState =
          channelName === 'zo.ai'
            ? state.zoai
            : type === ChannelTypeEnum.APP
            ? state.appChannels
            : channelSubType === 'WA'
            ? state.waChannels
            : type?.includes('TH') || channelType?.includes('TH')
            ? state.threads
            : state.channels;

        targetState[cId] = updatedData as ChannelDetails;
      }
      state.tempThreadsData = state.threads;
    },
    updateThreadListSearchQuery(state, action: PayloadAction<string>) {
      const keywordToFilter = action.payload;
      const tempThreadsData = state.tempThreadsData;

      if (_.isEmpty(keywordToFilter)) {
        state.threads = { ...tempThreadsData };
      } else {
        // Filter the threads based on the description
        const filteredThreads = Object.keys(tempThreadsData).reduce(
          (result: Record<string, ChannelDetails>, threadId) => {
            const description = tempThreadsData[threadId]?.description;
            const channelName = tempThreadsData[threadId]?.channelName;
            if (
              description
                ?.toLowerCase()
                ?.includes(keywordToFilter.toLowerCase()) ||
              channelName
                ?.toLowerCase()
                ?.includes(keywordToFilter.toLowerCase())
            ) {
              result[threadId] = tempThreadsData[threadId];
            }
            return result;
          },
          {}
        );
        state.threads = filteredThreads;
      }
      state.threadListSearchQuery = action.payload;
    },
    toggleViewOpenThreads(state) {
      state.isThreadOpenSwitch = !state.isThreadOpenSwitch;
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
    removeThread(state, action: PayloadAction<string>) {
      const channelId = action.payload;
      const allChannels = Object.entries({ ...state.threads });
      const filteredChannels = allChannels.filter(
        ([key, _v]) => key !== channelId
      );
      state.threads = Object.fromEntries(filteredChannels);
      const newChannelId = Object.keys(state.threads)[0];
      state.currentChannelId = newChannelId;
    },
    updateIsCreateNewThread(state, action: PayloadAction<boolean>) {
      state.isCreateNewThread = action.payload;
    },
    updateViewOrderDrawerState(state, action: PayloadAction<OrderDrawerState>) {
      state.viewOrderDrawer = action.payload;
    },
    clearAllChannelData(state) {
      state.channels = {};
      state.appChannels = {};
      state.waChannels = {};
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
      state.viewOrderDrawer = {
        state: false,
        orderId: 0,
        customerId: '',
      };
    },
    updateReplyingToMessage(
      state,
      action: PayloadAction<MessagePayload | undefined>
    ) {
      state.replyingToMessage = action.payload;
    },
    updateSelectedMessageData(
      state,
      action: PayloadAction<SelectedMessageData>
    ) {
      state.selectedMessageData = action.payload;
    },
    updateLogInTracked(state, action: PayloadAction<boolean>) {
      state.logInTracked = action.payload;
    },
    allCommonTheads(state, action: PayloadAction<CommonThreadsResponse>) {
      state.commonThreads = action.payload;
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
        const channelData: Partial<ChannelDetails> = Object.fromEntries(
          Object.entries(action.payload).filter(
            ([_key, value]) => !isNull(value) && !isUndefined(value)
          )
        );
        const { id = '', channelName } = channelData;
        const oldChannelName = {
          ...state.channels,
          ...state.waChannels,
          ...state.appChannels,
          ...state.threads,
        }?.[id]?.channelName;
        const payload = {
          ...action,
          payload: {
            [id]: {
              ...channelData,
              channelName: oldChannelName || channelName,
            },
          },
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
        commsSlice.caseReducers.removeThread(state, payload);
      }
    );
    builder.addMatcher(
      communicationApi.endpoints.getWhatsappTemplates.matchFulfilled,
      (state, action) => {
        state.whatsappTemplateData = action.payload;
      }
    );
  },
});

export const {
  addRecentThreadSearchList,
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
  toggleViewOpenThreads,
  updateViewOrderDrawerState,
  updateThreadTabNavigationValue,
  updateReplyingToMessage,
  updateSelectedMessageData,
  updateLogInTracked,
  updateIsSessionStarted,
  removeThread,
  allCommonTheads
} = commsSlice.actions;

export const getCommsSliceState = (rootState: RootState): CommsState =>
  rootState[COMMUNICATION_FEATURE_KEY];

export const getCurrentChannelId = createSelector(
  getCommsSliceState,
  (state) => state.currentChannelId
);

export const getAllRecentThreadSearchList = createSelector(
  getCommsSliceState,
  (state)=> state.recentThreadSearchList
)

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
    ({
      ...state.channels,
      ...state.waChannels,
      ...state.appChannels,
      ...state.threads,
    }[state.currentChannelId])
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

export const getAllWaChannels = createSelector(
  getCommsSliceState,
  (state) => state.waChannels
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
  (state) => ({
    ...state.channels,
    ...state.waChannels,
    ...state.appChannels,
    ...state.threads,
  })
);

export const getIsCreateNewThread = createSelector(
  getCommsSliceState,
  (state) => state.isCreateNewThread
);

export const getViewOpenThreadsState = createSelector(
  getCommsSliceState,
  (state) => state.isThreadOpenSwitch
);

export const getViewOrderDrawerState = createSelector(
  getCommsSliceState,
  (state) => state.viewOrderDrawer
);

export const getThreadTabNavigationValue = createSelector(
  getCommsSliceState,
  (state) => state.threadTabNavigationValue
);

export const getReplyingToMessage = createSelector(
  getCommsSliceState,
  (state) => state.replyingToMessage
);

export const getSelectedMessageData = createSelector(
  getCommsSliceState,
  (state) => state.selectedMessageData
);

export const getWhatsappTemplateData = createSelector(
  getCommsSliceState,
  (state) => state.whatsappTemplateData
);

export const getLogInTracked = createSelector(
  getCommsSliceState,
  (state) => state.logInTracked
);

export const getIsSessionStarted = createSelector(
  getCommsSliceState,
  (state) => state.isSessionStarted
);

export const getZoeyChannel = createSelector(
  getCommsSliceState,
  (state) => Object.keys(state.zoai)?.[0]
);

export const getCommonThreads = createSelector(
  getCommsSliceState,
  (state) => state.commonThreads
);
