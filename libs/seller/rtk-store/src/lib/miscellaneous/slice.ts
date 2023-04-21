import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { AppParams, Miscellaneous, ChannelType } from './model';
import { EventType, Notification } from '@notifee/react-native';
import { FilterInputs } from '../filter';
import moment from 'moment';

export const SLICE_FEATURE_KEY = 'miscellaneous';

export const initialMiscellaneousState: Miscellaneous = {
  notificationData: { notification: undefined, eventType: undefined },
  channelInfo: { id: '', type: ChannelType.Channel },
  sellerStoreData: {
    tokens: { refreshToken: '', role: '', token: '' },
  },
  appParams: {
    route: '',
    queryParams: '',
    cartCount: 0,
  },
  selectedChannelWorkspaceID: '',
  cartModalState: false,
  retryPolicies: {},
  currentPath: window.location.pathname,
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
    selectChannelInfo(
      state,
      action: PayloadAction<{ id: string; type?: ChannelType }>
    ) {
      state.channelInfo = {
        id: action.payload.id,
        type: action.payload.type || ChannelType.Channel,
      };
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
    },
    updateSelectedFilters(state, action: PayloadAction<FilterInputs>) {
      state.selectedFilters = action.payload;
    },
    // updateSearchKey(state, action: PayloadAction<string>) {
    //   state.searchKey = action.payload;
    // },
    updateSelectedChannelWorkspaceID(state, action: PayloadAction<string>) {
      state.selectedChannelWorkspaceID = action.payload;
    },
    closeCartModal(state) {
      state.cartModalState = false;
    },
    openCartModal(state) {
      state.cartModalState = true;
    },
    toggleCartModal(state) {
      state.cartModalState = !state.cartModalState;
    },
    updateRetryPolicy(
      state,
      action: PayloadAction<{
        id: string;
        params: {
          count: number;
          time: number;
        };
      }>
    ) {
      state.retryPolicies[action.payload.id] = action.payload.params;
    },
    updateCurrentPath(state, action: PayloadAction<string>) {
      state.currentPath = action.payload;
    },  
  },
});

export const miscellaneousReducer = miscellaneousSlice.reducer;

export const {
  storeNotification,
  selectChannelInfo,
  updateSellerWebAppTokens,
  updateAppParams,
  updateSelectedFilters,
  // updateSearchKey,
  updateSelectedChannelWorkspaceID,
  openCartModal,
  closeCartModal,
  toggleCartModal,
  updateRetryPolicy,
  updateCurrentPath,
} = miscellaneousSlice.actions;

export const getMiscellaneousSliceState = (
  rootState: RootState
): Miscellaneous => rootState[SLICE_FEATURE_KEY];

export const getNotificationData = createSelector(
  getMiscellaneousSliceState,
  (state) => state.notificationData
);

export const getSelectedChannel = createSelector(
  getMiscellaneousSliceState,
  (state) => state.channelInfo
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

export const getSelectedChannelWorkspaceId = createSelector(
  getMiscellaneousSliceState,
  (state) => state.selectedChannelWorkspaceID
);
export const getCartModalState = createSelector(
  getMiscellaneousSliceState,
  (state) => state?.cartModalState
);

export const selectRetryPolicy = createSelector(
  [getMiscellaneousSliceState, (state, filter) => filter],
  (miscellaneousState, filter: string) => {
    return (
      miscellaneousState.retryPolicies[filter] || {
        count: 0,
        time: moment().valueOf(),
      }
    );
  }
);

export const getCurrentPath = createSelector(
  getMiscellaneousSliceState,
  (state) => state?.currentPath  
);

