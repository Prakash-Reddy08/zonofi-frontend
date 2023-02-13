import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { AppParams, FilterInputs, Miscellaneous } from './model';
import { EventType, Notification } from '@notifee/react-native';

export const SLICE_FEATURE_KEY = 'miscellaneous';

export const initialMiscellaneousState: Miscellaneous = {
  notificationData: { notification: undefined, eventType: undefined },
  chatsChannelId: '',
  sellerStoreData: {
    tokens: { refreshToken: '', role: '', token: '' },
  },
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
    updateSellerWebAppTokens(
      state,
      action: PayloadAction<{
        tokens: {
          token: string;
          refreshToken: string;
          role: string;
        };
      }>
    ) {
      state.sellerStoreData.tokens = action.payload.tokens;
    },
    updateAppParams(state, action: PayloadAction<AppParams>) {
      state.appParams = action.payload;
      console.log(state.appParams, 'updateAppParams slice selectCommerceRoute');
    },
    updateSelectedFilters(state, action: PayloadAction<FilterInputs>) {
      state.selectedFilters = action.payload;
    },
    updateSearchKey(state, action: PayloadAction<string>) {
      state.searchKey = action.payload;
    },
  },
});

export const miscellaneousReducer = miscellaneousSlice.reducer;

export const {
  storeNotification,
  selectChatChannelId,
  updateSellerWebAppTokens,
  updateAppParams,
  updateSelectedFilters,
  updateSearchKey,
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

export const getSellerWebAppTokens = createSelector(
  getMiscellaneousSliceState,
  (state) => state.sellerStoreData.tokens
);

export const getAppParams = createSelector(
  getMiscellaneousSliceState,
  (state) => state?.appParams
);

export const getSelectedFilters = createSelector(
  getMiscellaneousSliceState,
  (state) => state.selectedFilters
);

export const getSearchKey = createSelector(
  getMiscellaneousSliceState,
  (state) => state.searchKey
);
