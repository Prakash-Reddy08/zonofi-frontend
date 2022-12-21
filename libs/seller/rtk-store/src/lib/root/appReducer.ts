import { combineReducers } from '@reduxjs/toolkit';
import {
  Api,
  workspaceSlice,
  mediaSlice,
  kycSlice,
  sentTeamInvitesSlice,
  onboardingSlice,
  linkedWorkspacesReducer,
  inviteSlice,
  messagesReducer,
  customerGroupSlice,
  customerChannelGroupsSlice,
  userPreferenceSlice,
  userSlice,
  channelsSlice,
  toastSlice,
  paymentSlice,
  eventsSlice,
  invoiceSlice,
  ledgerSlice,
} from '../../lib';
import { persistReducer } from 'redux-persist';
import { localAppStorage } from './local-storage';

const messagesPersistConfig = {
  key: 'messages',
  storage: localAppStorage,
  blacklist: ['messages'],
};

const appReducer = combineReducers({
  zonoSellerApi: Api.reducer,
  [userSlice.name]: userSlice.reducer,
  [toastSlice.name]: toastSlice.reducer,
  [paymentSlice.name]: paymentSlice.reducer,
  [invoiceSlice.name]: invoiceSlice.reducer,
  [workspaceSlice.name]: workspaceSlice.reducer,
  [invoiceSlice.name]: invoiceSlice.reducer,
  [ledgerSlice.name]: ledgerSlice.reducer,
  [eventsSlice.name]: eventsSlice.reducer,
  [userPreferenceSlice.name]: userPreferenceSlice.reducer,
  [channelsSlice.name]: channelsSlice.reducer,
  [customerChannelGroupsSlice.name]: customerChannelGroupsSlice.reducer,
  [customerGroupSlice.name]: customerGroupSlice.reducer,
  messagesData: persistReducer(messagesPersistConfig, messagesReducer),
  [inviteSlice.name]: inviteSlice.reducer,
  [onboardingSlice.name]: onboardingSlice.reducer,
  [mediaSlice.name]: mediaSlice.reducer,
  linkedWorkspacesData: linkedWorkspacesReducer,
  [sentTeamInvitesSlice.name]: sentTeamInvitesSlice.reducer,
  [kycSlice.name]: kycSlice.reducer,
});

export default appReducer;
