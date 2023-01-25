import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { AppParams, FilterInputs, Miscellaneous } from './model';
import { EventType, Notification } from '@notifee/react-native';

export const SLICE_FEATURE_KEY = 'miscellaneous';

export const initialMiscellaneousState: Miscellaneous = {
  notificationData: { notification: undefined, eventType: undefined },
  chatsChannelId: '',
  appParams: {
    route: '',
    queryParams: '',
  },
};

export const miscellaneousSlice = createSlice({
  name: SLICE_FEATURE_KEY,
  initialState: initialMiscellaneousState,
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
    updateAppParams(state, action: PayloadAction<AppParams>) {
      state.appParams = action.payload;
    },
    updateSelectedFilters(state, action: PayloadAction<FilterInputs>) {
      state.selectedFilters = action.payload;
    },
  },
});

export const miscellaneousReducer = miscellaneousSlice.reducer;

export const {
  storeNotification,
  selectChatChannelId,
  updateAppParams,
  updateSelectedFilters,
} = miscellaneousSlice.actions;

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
export const getAppParams = createSelector(
  getMiscellaneousSliceState,
  (state) => state?.appParams
);
export const getSelectedFilters = createSelector(
  getMiscellaneousSliceState,
  (state) => state.selectedFilters
);
