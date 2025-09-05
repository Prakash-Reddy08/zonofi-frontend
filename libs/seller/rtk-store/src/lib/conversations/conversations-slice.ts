import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  ConversationAssignee,
  ConversationData,
  ConversationStatusGroup,
} from './conversations-model';
import { ChannelDetails } from '../channel';
import { RootState } from '../root';

export const CONVERSATION_FETAURE_KEY = 'conversations';

export interface ConversationSliceState {
  conversationStatusMap: Record<ConversationStatusGroup, string[]>;
  currentConversation: ConversationData | null;
  channel: ChannelDetails;
  waConfig: any;
  alreadyAssignedMembers: ConversationAssignee[];
}

export const initialConversationDataState: ConversationSliceState = {
  conversationStatusMap: {
    [ConversationStatusGroup.OPEN]: [],
    [ConversationStatusGroup.INPROGRESS]: [],
    [ConversationStatusGroup.CLOSED]: [],
  },
  currentConversation: null,
  channel: {} as ChannelDetails,
  waConfig: {},
  alreadyAssignedMembers: [],
};

export const conversationSlice = createSlice({
  name: CONVERSATION_FETAURE_KEY,
  initialState: initialConversationDataState,
  reducers: {
    loadConversationStatusMap(
      state,
      action: PayloadAction<Record<ConversationStatusGroup, string[]>>,
    ) {
      state.conversationStatusMap = action.payload;
    },
    updateCurrentConversation(
      state,
      action: PayloadAction<ConversationData | null>,
    ) {
      state.currentConversation = action.payload;
    },
    updateChannel(state, action: PayloadAction<ChannelDetails>) {
      state.channel = action.payload;
    },
    updateWaConfig(state, action: PayloadAction<string>) {
      state.waConfig = action.payload;
    },
    updateAlreadyAssignedMembers(
      state,
      action: PayloadAction<ConversationAssignee[]>,
    ) {
      state.alreadyAssignedMembers = action.payload;
    },
  },
});

export const {
  loadConversationStatusMap,
  updateCurrentConversation,
  updateChannel,
  updateWaConfig,
  updateAlreadyAssignedMembers,
} = conversationSlice.actions;

export const getConversationSliceState = (
  rootState: RootState,
): ConversationSliceState => rootState[CONVERSATION_FETAURE_KEY];

export const getConversationStatusMap = createSelector(
  getConversationSliceState,
  (state) => state.conversationStatusMap,
);

export const getCurrentConversation = createSelector(
  getConversationSliceState,
  (state) => state.currentConversation,
);

export const getChannel = createSelector(
  getConversationSliceState,
  (state) => state.channel,
);

export const getWaConfig = createSelector(
  getConversationSliceState,
  (state) => state.waConfig,
);

export const getAssignedMembers = createSelector(
  getConversationSliceState,
  (state) => state.alreadyAssignedMembers,
);
