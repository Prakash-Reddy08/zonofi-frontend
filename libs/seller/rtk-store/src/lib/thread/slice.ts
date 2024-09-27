import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { isEmpty } from 'lodash';

export interface threadState {
  allSelectedMemberItem: string[];
}

export const initialThreadState: threadState = {
  allSelectedMemberItem: [],
};

const SELLER_ACTION_FEATURE_KEY = 'threadSlice';

export const threadSlice = createSlice({
  name: SELLER_ACTION_FEATURE_KEY,
  initialState: initialThreadState,
  reducers: {
    updateAllSelectedMemberItem(state, action: PayloadAction<string>) {
      if (!isEmpty(action.payload)) {
        const index = state.allSelectedMemberItem.indexOf(action.payload);

        if (index === -1) {
          state.allSelectedMemberItem.push(action.payload);
        } else {
          state.allSelectedMemberItem.splice(index, 1);
        }
      } else {
        state.allSelectedMemberItem = [];
      }
    },
  },
});

export const threadReducer = threadSlice.reducer;

export const { updateAllSelectedMemberItem } = threadSlice.actions;

const getsellerActionState = (rootState: RootState): threadState =>
  rootState[SELLER_ACTION_FEATURE_KEY];

export const getAllSelectedMemberItems = createSelector(
  getsellerActionState,
  (state) => state?.allSelectedMemberItem
);
