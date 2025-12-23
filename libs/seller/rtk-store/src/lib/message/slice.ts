import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root/root-types';
import { ActionDrawer, GroupMessageTimestampsProps } from './model';
import { v4 as uuidv4 } from 'uuid';
import {
  ChatActionType,
  Media,
  MessageActionType,
  MessageEnvelope,
} from '@zonofi/common';
import { GetWaGroupMessagesResponse } from '../waha/model';
import { ChannelTypeEnum } from '../channel/model';
import { UnreadMessageCount } from '../utils/helpers/interfaces';
import { getGroupMessageBoundryTimestamps } from './getGroupMessageBoundryTimestamps';
import { insertSorted } from './sort-and-insert-message';

export const MESSAGE_FEATURE_KEY = 'msgData';

interface SelectedMessageAction {
  action: null | MessageActionType;
  envelope: MessageEnvelope | undefined;
  isLoading?: boolean;
}

export interface GetWaGroupMessagesResponseWithNewMessageStatus
  extends GetWaGroupMessagesResponse {
  isNewMessage?: boolean;
}

export interface NonPlatformCustomerData {
  id?: string;
  displayName?: string;
  phoneNumber?: string;
}

export interface NonPlatformTeamMemberData {
  id?: string;
  displayName?: string;
  phoneNumber?: string;
}

export interface MsgState {
  messages: { [channel: string]: MessageEnvelope[] };
  waGroupMessagesInfo: GetWaGroupMessagesResponse;
  msgPagination: { [channel: string]: boolean };
  unreadMessageCount: Record<string, UnreadMessageCount>;
  hasUnreadMessage: { channel: boolean; thread: boolean };
  chatActionDrawer: ActionDrawer;
  scrollToBottom: boolean;
  scrollToTop: boolean;
  topMessageTimestamp?: string;
  bottomMessageTimestamp?: string;
  sessionId?: string;
  messageId?: string;
  timestamp?: number;
  msgId?: string;
  selectedMessage?: SelectedMessageAction;
  showLoader: boolean;
  isWaGroupMessagesLoading: boolean;
  isNewMessage?: boolean;
  nonPlatformCustomerData: NonPlatformCustomerData;
  nonPlatformTeamMemberData: NonPlatformTeamMemberData;
  shortcutsKeyBoard: boolean;
}

export const initialMsgState: MsgState = {
  messages: {},
  msgPagination: {},
  unreadMessageCount: {},
  hasUnreadMessage: { channel: false, thread: false },
  chatActionDrawer: {
    open: false,
    type: ChatActionType.NONE,
    suggestions: [],
    entityId: undefined,
    customerId: '',
    isRedirectFromZoAI: false,
  },
  scrollToBottom: false,

  scrollToTop: false,
  showLoader: false,
  waGroupMessagesInfo: {
    groupInfo: {
      id: '',
      name: '',
      icon: '',
      size: 0,
      participants: [],
    },
    messages: [],
  },
  isWaGroupMessagesLoading: false,
  nonPlatformCustomerData: {},
  nonPlatformTeamMemberData: {},
  shortcutsKeyBoard: false,
};

export const msgSlice = createSlice({
  name: MESSAGE_FEATURE_KEY,
  initialState: initialMsgState,
  reducers: {
    updateMessagesByChannelId(
      state,
      action: PayloadAction<{ channelId: string; messages: MessageEnvelope[] }>
    ) {
      const { channelId, messages } = action.payload;
      state.messages[channelId] = messages;
    },
    updateChannelPagination(
      state,
      action: PayloadAction<{ channelId: string; pagination: boolean }>
    ) {
      const { channelId, pagination } = action.payload;
      state.msgPagination[channelId] = pagination;
    },
    upsertMessage(state, action: PayloadAction<Partial<MessageEnvelope>>) {
      const message = action.payload;
      if (!message?.channel || !message?.message) return;

      const { channel, message: messagePayload } = message;

      message.displayTimetoken =
        messagePayload.eventTimestamp ?? message.timetoken;

      const existingChannel = state.messages[channel] ?? [];

      if (!messagePayload._id) return;

      const index = existingChannel.findIndex(
        ({ message: msg }) => msg._id === messagePayload._id
      );

      if (index !== -1) {
        const old = existingChannel[index];
        const oldTime = old.displayTimetoken;

        existingChannel[index] = {
          ...old,
          ...message,
        };

        const newTime = existingChannel[index].displayTimetoken;

        if (oldTime !== newTime) {
          existingChannel.sort(
            (a, b) => Number(a.timetoken) - Number(b.timetoken)
          );
        }
      } else {
        insertSorted(existingChannel, message as MessageEnvelope);
      }

      state.messages[channel] = existingChannel;
    },
    updateUnreadMessageCount(
      state,
      action: PayloadAction<Record<string, Partial<UnreadMessageCount>>>
    ) {
      const { payload } = action;
      const unreadMessageCount = { ...state.unreadMessageCount };

      Object.entries(payload).forEach(([chId, data]) => {
        if (!chId.includes('inbound_v1')) {
          const oldData = unreadMessageCount?.[chId] || { count: 0, type: '' };
          unreadMessageCount[chId] = oldData
            ? { ...oldData, ...data }
            : ({ ...data } as UnreadMessageCount);
        }
      });

      const channelUnread = Object.values(unreadMessageCount).filter(
        (x) => x.type === 'channel' && x.count > 0
      ).length;
      const threadUnread = Object.values(unreadMessageCount).filter(
        (x) => x.type.includes('thread') && x.count > 0
      ).length;

      state.unreadMessageCount = unreadMessageCount;
      state.hasUnreadMessage = {
        channel: channelUnread !== 0,
        thread: threadUnread !== 0,
      };
    },
    clearAllMessageData(state) {
      state.messages = {};
      state.msgPagination = {};
    },
    clearUnreadData(state) {
      state.unreadMessageCount = {};
      state.hasUnreadMessage = { channel: false, thread: false };
    },
    updateChatActionDrawer(state, action: PayloadAction<ActionDrawer>) {
      state.chatActionDrawer = { ...action?.payload };
    },
    updateChatActionCustomerId(state, action: PayloadAction<string>) {
      state.chatActionDrawer.customerId = action.payload;
    },
    updateChatActionDrawerOpen(state, action: PayloadAction<boolean>) {
      state.chatActionDrawer.open = action.payload;
    },
    closeChatActionDrawer(state) {
      state.chatActionDrawer = initialMsgState.chatActionDrawer;
    },
    updateScrollToBottom(state, action: PayloadAction<boolean>) {
      state.scrollToBottom = action.payload;
    },
    updateShortCut(state, action: PayloadAction<boolean>) {
      state.shortcutsKeyBoard = action.payload;
    },
    updateScrollToTop(state, action: PayloadAction<boolean>) {
      state.scrollToTop = action.payload;
    },
    updateSelectedMessage(state, action: PayloadAction<SelectedMessageAction>) {
      state.selectedMessage = action.payload;
    },
    updateShowLoader(state, action: PayloadAction<boolean>) {
      state.showLoader = action.payload;
    },

    updateWaGroupMessagesInfo(
      state,
      action: PayloadAction<GetWaGroupMessagesResponseWithNewMessageStatus>
    ) {
      console.log('updateMessageTriggered');
      const isNewMessage = action.payload.isNewMessage;
      const groupInfo = action.payload.groupInfo;
      const newMessages = action.payload.messages;
      const existingMessages = state.waGroupMessagesInfo.messages || [];

      console.log(
        'Existing Messages : ',
        existingMessages,
        ' New Messages : ',
        newMessages
      );

      // Append new messages while ensuring uniqueness
      const mergedMessages = (
        isNewMessage
          ? [...newMessages, ...existingMessages]
          : [...existingMessages, ...newMessages]
      ).filter(
        (msg, index, self) => index === self.findIndex((m) => m.id === msg.id) // Avoid duplicates
      );

      console.log('Merged Messages : ', mergedMessages);
      const timestamps = getGroupMessageBoundryTimestamps(mergedMessages);
      console.log('Timestamps : ', timestamps);
      state.waGroupMessagesInfo.groupInfo = groupInfo;
      state.waGroupMessagesInfo.messages = mergedMessages;
      state.topMessageTimestamp = timestamps.topMessageTimestamp;
      state.bottomMessageTimestamp = timestamps.bottomMessageTimestamp;
    },
    updateWaGroupMessagesLoading(state, action: PayloadAction<boolean>) {
      state.isWaGroupMessagesLoading = action.payload;
    },
    updateWaGroupMessageBoundries(
      state,
      action: PayloadAction<GroupMessageTimestampsProps>
    ) {
      ({
        topMessageTimestamp: state.topMessageTimestamp,
        bottomMessageTimestamp: state.bottomMessageTimestamp,
      } = action.payload);
    },
    updateWaGroupMessageData(
      state,
      action: PayloadAction<{
        sessionId: string;
        messageId: string;
        timestamp: number;
      }>
    ) {
      ({
        sessionId: state.sessionId,
        messageId: state.messageId,
        timestamp: state.timestamp,
      } = action.payload);
    },
    updateNonPlatformCustomerData(
      state,
      action: PayloadAction<NonPlatformCustomerData>
    ) {
      state.nonPlatformCustomerData = action.payload;
    },
    updateNonPlatformTeamMemberData(
      state,
      action: PayloadAction<NonPlatformTeamMemberData>
    ) {
      state.nonPlatformTeamMemberData = action.payload;
    },
  },
});

export const {
  updateMessagesByChannelId,
  updateChannelPagination,
  upsertMessage,
  clearAllMessageData,
  updateUnreadMessageCount,
  clearUnreadData,
  updateChatActionDrawer,
  updateChatActionCustomerId,
  updateChatActionDrawerOpen,
  updateScrollToBottom,
  updateShortCut,
  updateScrollToTop,
  closeChatActionDrawer,
  updateSelectedMessage,
  updateShowLoader,
  updateWaGroupMessageBoundries,
  updateWaGroupMessageData,
  updateWaGroupMessagesInfo,
  updateWaGroupMessagesLoading,
  updateNonPlatformCustomerData,
  updateNonPlatformTeamMemberData,
} = msgSlice.actions;

export const getMsgSliceState = (rootState: RootState): MsgState =>
  rootState[MESSAGE_FEATURE_KEY];

export const getChannelMessages = (channelId: string) =>
  createSelector(
    getMsgSliceState,
    (state) => state.messages?.[channelId] || []
  );

export const getAllMessages = createSelector(
  getMsgSliceState,
  (state) => state.messages || []
);

export const getCurrentChannelPagination = (channelId: string) =>
  createSelector(
    getMsgSliceState,
    (state) => state.msgPagination?.[channelId] || false
  );

export const getHasUnreadMessageData = createSelector(
  getMsgSliceState,
  (state) => state.hasUnreadMessage
);

export const getUnreadMesssageCount = createSelector(
  getMsgSliceState,
  (state) => state.unreadMessageCount
);

export const getChannelUnreadMesssageCount = (channelId: string) =>
  createSelector(
    getMsgSliceState,
    (state) => state.unreadMessageCount[channelId]?.count || 0
  );

export const getChatActionDrawer = createSelector(
  getMsgSliceState,
  (state) => state.chatActionDrawer
);

export const getIsScrollToBottom = createSelector(
  getMsgSliceState,
  (state) => state.scrollToBottom
);

export const getIsScrollToTop = createSelector(
  getMsgSliceState,
  (state) => state.scrollToTop
);

export const getSelectedMessage = createSelector(
  getMsgSliceState,
  (state) => state.selectedMessage
);

export const getShowLoader = createSelector(
  getMsgSliceState,
  (state) => state.showLoader
);

export const getWaGroupMessagesInfo = createSelector(
  getMsgSliceState,
  (state) => state.waGroupMessagesInfo
);

export const getWaGroupMessagesLoading = createSelector(
  getMsgSliceState,
  (state) => state.isWaGroupMessagesLoading
);

export const getWaGroupMessageBoundries = createSelector(
  getMsgSliceState,
  (state) => {
    const { topMessageTimestamp, bottomMessageTimestamp } = state;
    return {
      topMessageTimestamp,
      bottomMessageTimestamp,
    };
  }
);

export const getWaGroupDetails = createSelector(getMsgSliceState, (state) => {
  const { sessionId, messageId, timestamp } = state;
  return {
    sessionId,
    messageId,
    timestamp,
  };
});

export const getTotalUnreadCountByType = createSelector(
  getMsgSliceState,
  (state) => {
    const unreadCounts = Object.values(state.unreadMessageCount);
    const customerThreadUnreadCount = unreadCounts.filter(
      (x) => x.type === ChannelTypeEnum.CUSTOMERTHREAD && x.count > 0
    ).length;
    const issueThreadUnreadCount = unreadCounts.filter(
      (x) => x.type === ChannelTypeEnum.ISSUETHREAD && x.count > 0
    ).length;
    const groupThreadUnreadCount = unreadCounts.filter(
      (x) => x.type === ChannelTypeEnum.GROUPTHREAD && x.count > 0
    ).length;
    return {
      customerThreadUnreadCount,
      issueThreadUnreadCount,
      groupThreadUnreadCount,
    };
  }
);

export const getNonPlatformCustomerData = createSelector(
  getMsgSliceState,
  (state) => state.nonPlatformCustomerData
);

export const getNonPlatformTeamMemberData = createSelector(
  getMsgSliceState,
  (state) => state.nonPlatformTeamMemberData
);

export const getShortCutsKeyBoards = createSelector(
  getMsgSliceState,
  (state) => state.shortcutsKeyBoard
);
