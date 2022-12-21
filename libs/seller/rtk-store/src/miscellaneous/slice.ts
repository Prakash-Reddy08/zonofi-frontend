import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { Miscellaneous } from './model';
import { EventType, Notification } from '@notifee/react-native';

export const SLICE_FEATURE_KEY = 'miscellaneous';

export const initialMiscellanousState: Miscellaneous = {
  notificationData: { notification: undefined, eventType: undefined },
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
  },
});

export const miscellaneousReducer = miscellaneousSlice.reducer;

export const { storeNotification } = miscellaneousSlice.actions;

export const getMiscellaneousSliceState = (
  rootState: RootState
): Miscellaneous => rootState[SLICE_FEATURE_KEY];

export const getNotificationData = createSelector(
  getMiscellaneousSliceState,
  (state) => state.notificationData
);
