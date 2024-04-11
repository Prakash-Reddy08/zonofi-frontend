import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { ZoeyMessageType } from '@zonofi/shared';
import { ZoeyScreens } from './model';

export const ZOEY_FEATURE_KEY = 'zoey';

interface initialZoeyState {
  zoeyDrawerIsOpen: boolean;
  currentActiveScreen: ZoeyScreens;
  messages: {
    messageType: ZoeyMessageType;
    message: any;
    author: 'zoey' | 'me';
  }[];
}

export const initialZoeyState: initialZoeyState = {
  zoeyDrawerIsOpen: false,
  currentActiveScreen: 'welcome',
  messages: [],
};

export const zoeySlice = createSlice({
  name: ZOEY_FEATURE_KEY,
  initialState: initialZoeyState,
  reducers: {
    openZoeyDrawer(state) {
      state.zoeyDrawerIsOpen = true;
    },
    closeZoeyDrawer(state) {
      state.zoeyDrawerIsOpen = false;
    },
    updateZoeyMessages(
      state,
      action: PayloadAction<{
        messages: {
          messageType: ZoeyMessageType;
          message: any;
          author: 'zoey' | 'me';
        }[];
      }>
    ) {
      state.messages = action?.payload?.messages;
    },
    updateZoeyScreen(state, action: PayloadAction<ZoeyScreens>) {
      state.currentActiveScreen = action?.payload;
    },
  },
});

export const {
  openZoeyDrawer,
  closeZoeyDrawer,
  updateZoeyMessages,
  updateZoeyScreen,
} = zoeySlice.actions;

export const getZoeySliceState = (rootState: RootState): initialZoeyState =>
  rootState[ZOEY_FEATURE_KEY];

export const getZoeyDrawerIsOpen = createSelector(
  getZoeySliceState,
  (state) => state.zoeyDrawerIsOpen
);

export const getZoeyMessages = createSelector(
  getZoeySliceState,
  (state) => state.messages
);

export const getZoeyActiveScreen = createSelector(
  getZoeySliceState,
  (state) => state.currentActiveScreen
);
