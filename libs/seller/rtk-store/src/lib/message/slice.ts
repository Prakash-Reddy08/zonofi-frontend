import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { ActionDrawer } from './model';
import { UnreadMessageCount } from '../helpers';
import _ from 'lodash';
import uuid from 'react-native-uuid';
import {
  ChatActionType,
  Media,
  MessageActionType,
  MessageEnvelope,
  MsgUsrData,
} from '@zonofi/common';

export const MESSAGE_FEATURE_KEY = 'msgData';

interface SelectedMessageAction {
  action: null | MessageActionType;
  envelope: MessageEnvelope | undefined;
  isLoading?: boolean;
}
export interface MsgState {
  messages: { [channel: string]: MessageEnvelope[] };
  msgPagination: { [channel: string]: boolean };
  typingIndicator: { [chnlId: string]: { [userId: string]: string | null } };
  typingIndicatorTimeout: number;
  usersMetaData: { [userId: string]: MsgUsrData };
  unreadMessageCount: Record<string, UnreadMessageCount>;
  hasUnreadMessage: { channel: boolean; thread: boolean };
  chatActionDrawer: ActionDrawer;
  scrollToBottom: boolean;
  deleteMessage?: MessageEnvelope;
  forwardMessage?: MessageEnvelope;
  selectedMessage?: SelectedMessageAction;
  showLoader: boolean;
}

export const initialMsgState: MsgState = {
  messages: {},
  msgPagination: {},
  typingIndicator: {},
  typingIndicatorTimeout: 10,
  usersMetaData: {},
  unreadMessageCount: {},
  hasUnreadMessage: { channel: false, thread: false },
  chatActionDrawer: {
    open: false,
    type: ChatActionType.SEND_PRICES,
    suggestions: [],
    entityId: undefined,
    customerId: '',
    isRedirectFromZoAI: false,
  },
  scrollToBottom: false,
  forwardMessage: undefined,
  showLoader: false,
};

export const msgSlice = createSlice({
  name: MESSAGE_FEATURE_KEY,
  initialState: initialMsgState,
  reducers: {
    updateMessages(
      state,
      action: PayloadAction<{ [channel: string]: MessageEnvelope[] }>
    ) {
      const messages = { ...state.messages };
      const updatedMessages = { ...messages, ...action.payload };
      state.messages = updatedMessages;
    },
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
    updateTypingIndicator(
      state,
      action: PayloadAction<{
        [chnlId: string]: { [userId: string]: string | null };
      }>
    ) {
      const typingIndicator = { ...state.typingIndicator };
      const updated = { ...typingIndicator, ...action.payload };
      state.typingIndicator = updated;
    },
    addUserMetaData(state, action: PayloadAction<MsgUsrData>) {
      state.usersMetaData[action.payload.id] = action.payload;
    },
    upsertMessage(state, action: PayloadAction<Partial<MessageEnvelope>>) {
      const message = action.payload;
      if (!message || !message.channel || !message.message) {
        return;
      }
      const { channel, message: messagePayload } = message;

      if (!(channel.includes('_inbound_v1') && !messagePayload?.isZoey)) {
        const existingChannel = [...(state.messages[channel] || [])];

        if (messagePayload._id) {
          // Update existing message
          const existingMessageIndex = existingChannel.findIndex((msg) => {
            const curr = { ...msg.message };
            return curr._id === messagePayload._id;
          });
          if (existingMessageIndex !== -1) {
            const oldMessage = {
              ...existingChannel[existingMessageIndex],
            };
            const oldMedia = Object.fromEntries(
              oldMessage?.message?.media?.map((x, index) => {
                const media = { ...x };
                return [media?._id || index.toString(), media];
              }) || []
            );
            const media: Media[] =
              message.message?.media?.map((item, index) => ({
                ...oldMedia?.[item?._id || index.toString()],
                ...item,
              })) || [];
            if (media.length) {
              message.message.media = media;
            }
            existingChannel[existingMessageIndex] = {
              ...oldMessage,
              ...message,
            };
          } else {
            // Insert new message
            existingChannel.push(message as MessageEnvelope);
          }
        } else {
          // Insert new message without _id
          const newMessage = {
            ...message,
            message: { ...messagePayload, _id: uuid.v4() },
          } as MessageEnvelope;
          existingChannel.push(newMessage);
        }

        // Sort messages based on timetoken
        existingChannel.sort(
          (a, b) => Number(a.timetoken) - Number(b.timetoken)
        );

        state.messages[channel] = existingChannel;
      }
    },
    updateUnreadMessageCount(
      state,
      action: PayloadAction<Record<string, Partial<UnreadMessageCount>>>
    ) {
      const { payload } = action;
      const unreadMessageCount = { ...state.unreadMessageCount };

      Object.entries(payload).forEach(([chId, data]) => {
        if (!chId.includes('inbound_v1')) {
          const oldData = unreadMessageCount?.[chId];
          unreadMessageCount[chId] = oldData
            ? { ...oldData, ...data }
            : ({ ...data } as UnreadMessageCount);
        }
      });

      const channelUnread = Object.values(unreadMessageCount).filter(
        (x) =>
          x.type !== 'zo.ai' &&
          (_.isUndefined(x.type) || !x.type?.includes('TH')) &&
          x.count > 0
      ).length;
      const threadUnread = Object.values(unreadMessageCount).filter(
        (x) => x.type?.includes('TH') && x.count > 0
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
    closeChatActionDrawer(state) {
      state.chatActionDrawer.open = false;
      state.chatActionDrawer.entityId = undefined;
    },
    updateScrollToBottom(state, action: PayloadAction<boolean>) {
      state.scrollToBottom = action.payload;
    },
    updateDeleteMessage(
      state,
      action: PayloadAction<MessageEnvelope | undefined>
    ) {
      state.deleteMessage = action.payload;
    },
    updateForwardMessage(
      state,
      action: PayloadAction<MessageEnvelope | undefined>
    ) {
      state.forwardMessage = action.payload;
    },
    updateSelectedMessage(state, action: PayloadAction<SelectedMessageAction>) {
      state.selectedMessage = action.payload;
    },
    updateShowLoader(state, action: PayloadAction<boolean>) {
      state.showLoader = action.payload;
    },
  },
});

export const {
  updateMessages,
  updateMessagesByChannelId,
  updateChannelPagination,
  updateTypingIndicator,
  addUserMetaData,
  upsertMessage,
  clearAllMessageData,
  updateUnreadMessageCount,
  clearUnreadData,
  updateChatActionDrawer,
  updateScrollToBottom,
  closeChatActionDrawer,
  updateDeleteMessage,
  updateForwardMessage,
  updateSelectedMessage,
  updateShowLoader,
} = msgSlice.actions;

export const getMsgSliceState = (rootState: RootState): MsgState =>
  rootState[MESSAGE_FEATURE_KEY];

export const getAllMessages = createSelector(
  getMsgSliceState,
  (state) => state.messages
);

export const getCurrentChannelMessages = (channelId: string) =>
  createSelector(
    getMsgSliceState,
    (state) => state.messages?.[channelId] || []
  );

export const getCurrentChannelPagination = (channelId: string) =>
  createSelector(
    getMsgSliceState,
    (state) => state.msgPagination?.[channelId] || false
  );

export const getTypingIndicators = createSelector(
  getMsgSliceState,
  (state) => state.typingIndicator
);

export const getCurrentChannelTypingIndicator = (channelId: string) =>
  createSelector(
    getMsgSliceState,
    (state) => state.typingIndicator?.[channelId] || {}
  );

export const getTypingIndicatorTimeout = createSelector(
  getMsgSliceState,
  (state) => state.typingIndicatorTimeout
);

export const getAllUsersMetaData = createSelector(
  getMsgSliceState,
  (state) => state.usersMetaData
);

export const getHasUnreadMessageData = createSelector(
  getMsgSliceState,
  (state) => state.hasUnreadMessage
);

export const getUnreadMesssageCount = createSelector(
  getMsgSliceState,
  (state) => state.unreadMessageCount
);

export const getChatActionDrawer = createSelector(
  getMsgSliceState,
  (state) => state.chatActionDrawer
);

export const getIsScrollToBottom = createSelector(
  getMsgSliceState,
  (state) => state.scrollToBottom
);

export const getDeleteMessage = createSelector(
  getMsgSliceState,
  (state) => state.deleteMessage
);

export const getForwardMessage = createSelector(
  getMsgSliceState,
  (state) => state.forwardMessage
);

export const getSelectedMessage = createSelector(
  getMsgSliceState,
  (state) => state.selectedMessage
);

export const getShowLoader = createSelector(
  getMsgSliceState,
  (state) => state.showLoader
);
