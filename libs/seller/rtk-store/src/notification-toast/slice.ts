import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { NotificationToast } from './model';

export const NOTIFICATION_TOAST_FEATURE_KEY = 'notification-toast';

export const initialNotificationToastState: NotificationToast = {
  canDisplay: false,
  message: '',
  customerName: '',
};

export const notificationToastSlice = createSlice({
  name: NOTIFICATION_TOAST_FEATURE_KEY,
  initialState: initialNotificationToastState,
  reducers: {
    showNotificationToast(state, action: PayloadAction<NotificationToast>) {
      state.canDisplay = true;
      state.message = action.payload.message;
      state.customerName = action.payload.customerName;
    },
    hideNotificationToast(state) {
      state.canDisplay = false;
    },
  },
});

export const notificationToastReducer = notificationToastSlice.reducer;

export const { showNotificationToast, hideNotificationToast } =
  notificationToastSlice.actions;

export const getNotificationToastState = (
  rootState: RootState
): NotificationToast => rootState[NOTIFICATION_TOAST_FEATURE_KEY];

export const getNotificationToastVisibility = createSelector(
  getNotificationToastState,
  (state) => state.canDisplay
);

export const getNotificationToast = createSelector(
  getNotificationToastState,
  (state) => state
);
