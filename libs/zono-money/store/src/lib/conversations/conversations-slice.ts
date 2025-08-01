import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ConversationStatusGroup } from './conversations-model';
import { RootState } from '../root/ReduxStore.store';

export const CONVERSATION_FETAURE_KEY = 'conversations';

export interface ConversationSliceState {
  conversationStatusMap: Record<ConversationStatusGroup, string[]>;
}

export const initialConversationDataState: ConversationSliceState = {
  conversationStatusMap: {
    [ConversationStatusGroup.OPEN]: [],
    [ConversationStatusGroup.INPROGRESS]: [],
    [ConversationStatusGroup.CLOSED]: [],
  },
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
  },
});

export const { loadConversationStatusMap } = conversationSlice.actions;

export const getConversationSliceState = (
  rootState: RootState
): ConversationSliceState => rootState[CONVERSATION_FETAURE_KEY];

export const getConversationStatusMap = createSelector(
  getConversationSliceState,
  (state) => state.conversationStatusMap
);
