import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { RegisteredCustomer } from './model';

export const SIMULATOR_FEATURE_KEY = 'simulator';

interface SimulatorState {
  chatId?: string;
  customer?: RegisteredCustomer;
  gotCustomerDetails?: boolean;
  localhostPort?: string;
  typebotId?: string;
  typebotCustomerId?: string;
  botName?: {
    isEnabled: boolean;
    name: string;
  };
}

const initialSimulatorState: SimulatorState = {};

export const simulatorSlice = createSlice({
  name: SIMULATOR_FEATURE_KEY,
  initialState: initialSimulatorState,
  reducers: {
    clearSimulatorData(state) {
      state.chatId = undefined;
      state.customer = undefined;
      state.gotCustomerDetails = undefined;
      state.localhostPort = undefined;
    },
    updateCustomBotName(
      state,
      action: PayloadAction<{ isEnabled: boolean; name: string }>
    ) {
      if (!state.botName) {
        state.botName = { isEnabled: false, name: '' };
      }
      state.botName.isEnabled = action.payload.isEnabled;
      state.botName.name = action.payload.name;
    },
    updateChatId(state, action: PayloadAction<string>) {
      state.chatId = action.payload;
    },
    updateCustomer(state, action: PayloadAction<RegisteredCustomer>) {
      state.customer = action.payload;
    },
    updateGotCustomerDetails(state, action: PayloadAction<boolean>) {
      state.gotCustomerDetails = action.payload;
    },
    updateLocalhostPort(state, action: PayloadAction<string>) {
      state.localhostPort = action.payload;
    },
    updateTypebotId(state, action: PayloadAction<string>) {
      state.typebotId = action.payload;
    },
    updateTypebotCustomerId(state, action: PayloadAction<string>) {
      state.typebotCustomerId = action.payload;
    },
  },
});

export const {
  clearSimulatorData,
  updateCustomBotName,
  updateChatId,
  updateCustomer,
  updateGotCustomerDetails,
  updateLocalhostPort,
  updateTypebotId,
  updateTypebotCustomerId,
} = simulatorSlice.actions;

export const simulatorSliceState = (rootState: RootState): SimulatorState =>
  rootState[SIMULATOR_FEATURE_KEY];

export const getChatId = createSelector(
  simulatorSliceState,
  (state) => state.chatId
);

export const getCompanyName = createSelector(
  simulatorSliceState,
  (state) => state.customer?.companyName
);

export const getCustomBotName = createSelector(
  simulatorSliceState,
  (state) => state.botName
);

export const getCustomer = createSelector(
  simulatorSliceState,
  (state) => state.customer
);

export const getCustomerChannelId = createSelector(
  simulatorSliceState,
  (state) => state.customer?.channelId
);

export const getCustomerRefreshToken = createSelector(
  simulatorSliceState,
  (state) => state.customer?.refreshToken
);

export const getCustomerToken = createSelector(
  simulatorSliceState,
  (state) => state.customer?.token
);

export const getGotCustomerDetails = createSelector(
  simulatorSliceState,
  (state) => state.gotCustomerDetails
);

export const getLocalhostPort = createSelector(
  simulatorSliceState,
  (state) => state.localhostPort
);

export const getRegisteredCustomerId = createSelector(
  simulatorSliceState,
  (state) => state.customer?.id
);

export const getSenderUserId = createSelector(
  simulatorSliceState,
  (state) => state.customer?.senderUserId
);

export const getTypebotId = createSelector(
  simulatorSliceState,
  (state) => state.typebotId
);

export const getTypebotCustomerId = createSelector(
  simulatorSliceState,
  (state) => state.typebotCustomerId
);
