import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  ConversationData,
  ConversationStatusGroup,
} from './conversations-model';
import { RootState } from '../root/ReduxStore.store';

export const CONVERSATION_FETAURE_KEY = 'conversations';

export interface ConversationSliceState {
  conversationStatusMap: Record<ConversationStatusGroup, string[]>;
  currentConversation: ConversationData | null;
}

export const initialConversationDataState: ConversationSliceState = {
  conversationStatusMap: {
    [ConversationStatusGroup.OPEN]: [],
    [ConversationStatusGroup.INPROGRESS]: [],
    [ConversationStatusGroup.CLOSED]: [],
  },
  currentConversation: null,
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
  },
});

export const { loadConversationStatusMap, updateCurrentConversation } =
  conversationSlice.actions;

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
