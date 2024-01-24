import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { Media, MessageEnvelope, UserData } from './model';

export const MESSAGE_FEATURE_KEY = 'msgData';

export interface MsgState {
  messages: { [channel: string]: MessageEnvelope[] };
  msgPagination: { [channel: string]: boolean };
  typingIndicator: { [chnlId: string]: { [userId: string]: string | null } };
  typingIndicatorTimeout: number;
  usersMetaData: { [userId: string]: UserData };
}

export const initialMsgState: MsgState = {
  messages: {},
  msgPagination: {},
  typingIndicator: {},
  typingIndicatorTimeout: 10,
  usersMetaData: {},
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
    addUserMetaData(state, action: PayloadAction<UserData>) {
      state.usersMetaData[action.payload.id] = action.payload;
    },
    upsertMessage(state, action: PayloadAction<Partial<MessageEnvelope>>) {
      const message = action.payload;
      if (typeof message.channel !== 'undefined') {
        const msgChnl = message.channel;
        const existingChannel = state.messages[msgChnl];
        if (existingChannel && typeof message.message?._id !== 'undefined') {
          const existingMessages = Object.fromEntries(
            existingChannel?.map((x) => [x.message._id, x])
          );
          const oldMessage = existingMessages[message.message._id];
          if (oldMessage) {
            const oldMedia = Object.fromEntries(
              oldMessage?.message?.media?.map((x, index) => [
                x?._id || index.toString(),
                x,
              ]) || []
            );
            const media: Media[] =
              message.message?.media?.map((item, index) => ({
                ...oldMedia?.[item?._id || index.toString()],
                ...item,
              })) || [];
            if (media.length) {
              message.message.media = media;
            }
            existingMessages[message.message._id] = {
              ...oldMessage,
              ...message,
            };
          } else {
            existingMessages[message.message._id] = message as MessageEnvelope;
          }
          state.messages[msgChnl] = Object.values(existingMessages);
        }
      }
    },
    clearAllMessageData(state) {
      state.messages = {};
      state.msgPagination = {};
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
