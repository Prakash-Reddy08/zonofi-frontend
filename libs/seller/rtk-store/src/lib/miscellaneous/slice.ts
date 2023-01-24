import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { Miscellaneous } from './model';
import { EventType, Notification } from '@notifee/react-native';

export const SLICE_FEATURE_KEY = 'miscellaneous';

export const initialMiscellanousState: Miscellaneous = {
  notificationData: { notification: undefined, eventType: undefined },
  chatsChannelId: '',
};

export const miscellaneousSlice = createSlice({
  name: SLICE_FEATURE_KEY,
  initialState: initialMiscellanousState,
  reducers: {
    storeNotification(
      state,
      action: PayloadAction<{
        notification: Notification;
        eventType: EventType;
      }>
    ) {
      state.notificationData = {
        eventType: action.payload.eventType,
        notification: action.payload.notification,
      };
    },
    selectChatChannelId(state, action: PayloadAction<string>) {
      state.chatsChannelId = action.payload;
    },
  },
});

export const miscellaneousReducer = miscellaneousSlice.reducer;

export const { storeNotification, selectChatChannelId } =
  miscellaneousSlice.actions;

export const getMiscellaneousSliceState = (
  rootState: RootState
): Miscellaneous => rootState[SLICE_FEATURE_KEY];

export const getNotificationData = createSelector(
  getMiscellaneousSliceState,
  (state) => state.notificationData
);

export const getSelectedChatChannelId = createSelector(
  getMiscellaneousSliceState,
  (state) => state.chatsChannelId
);
