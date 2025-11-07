import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  ConversationData,
  ConversationStatusGroup,
  WaConfigData,
} from './conversations-model';
import { RootState } from '../root/ReduxStore.store';
import { ChannelDetails } from '../invoice';

export const CONVERSATION_FETAURE_KEY = 'conversations';

export interface ConversationSliceState {
  conversationStatusMap: Record<ConversationStatusGroup, string[]>;
  currentConversation: ConversationData | null;
  channel: ChannelDetails;
  waConfig: WaConfigData[];
}

export const initialConversationDataState: ConversationSliceState = {
  conversationStatusMap: {
    [ConversationStatusGroup.OPEN]: [],
    [ConversationStatusGroup.INPROGRESS]: [],
    [ConversationStatusGroup.CLOSED]: [],
  },
  currentConversation: null,
  channel: {} as ChannelDetails,
  waConfig: [],
};

export const conversationSlice = createSlice({
  name: CONVERSATION_FETAURE_KEY,
  initialState: initialConversationDataState,
  reducers: {
    loadConversationStatusMap(
      state,
      action: PayloadAction<Record<ConversationStatusGroup, string[]>>
    ) {
      state.conversationStatusMap = action.payload;
    },
    updateCurrentConversation(
      state,
      action: PayloadAction<ConversationData | null>
    ) {
      state.currentConversation = action.payload;
    },
    updateChannel(state, action: PayloadAction<ChannelDetails>) {
      state.channel = action.payload;
    },
    updateWaConfig(state, action: PayloadAction<WaConfigData[]>) {
      state.waConfig = action.payload;
    },
  },
});

export const {
  loadConversationStatusMap,
  updateCurrentConversation,
  updateChannel,
  updateWaConfig,
} = conversationSlice.actions;

export const getConversationSliceState = (
  rootState: RootState
): ConversationSliceState => rootState[CONVERSATION_FETAURE_KEY];

export const getConversationStatusMap = createSelector(
  getConversationSliceState,
  (state) => state.conversationStatusMap
);

export const getCurrentConversation = createSelector(
  getConversationSliceState,
  (state) => state.currentConversation
);

export const getChannel = createSelector(
  getConversationSliceState,
  (state) => state.channel
);

export const getWaConfig = createSelector(getConversationSliceState, (state) =>
  state.waConfig?.find((x) => x.isDefault)
);
