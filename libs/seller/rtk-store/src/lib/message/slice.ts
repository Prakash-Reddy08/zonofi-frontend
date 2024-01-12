import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { Media, MessageEnvelope } from './model';

export const MESSAGE_FEATURE_KEY = 'msgData';

export interface MsgState {
  messages: { [channel: string]: MessageEnvelope[] };
  msgPagination: { [channel: string]: boolean };
  msgMedia: { [msgId: string]: Media[] };
}

export const initialMsgState: MsgState = {
  messages: {},
  msgPagination: {},
  msgMedia: {},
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
    updateMessageMedia(
      state,
      action: PayloadAction<{ msgId: string; files: Media[] }>
    ) {
      const { files, msgId } = action.payload;
      state.msgMedia[msgId] = files;
    },
  },
});

export const {
  updateMessages,
  updateMessagesByChannelId,
  updateChannelPagination,
  updateMessageMedia,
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

export const getMessageMedia = createSelector(
  getMsgSliceState,
  (state) => state.msgMedia
);
