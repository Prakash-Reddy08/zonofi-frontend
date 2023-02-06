import { combineReducers } from '@reduxjs/toolkit';
import { Api } from '../api/root-api';
import { userSlice } from '../auth';
import { channelsSlice } from '../channels';
import { eventsSlice } from '../events';
import { invoiceSlice } from '../invoice';
import { ledgerSlice } from '../ledger';
import { paymentSlice } from '../payment';
import { toastSlice } from '../toast';
import { userPreferenceSlice } from '../user-preference';
import { workspaceSlice } from '../workspace';
import { customerChannelGroupsSlice } from '../customer-channel-groups';
import { customerGroupSlice } from '../customer-group-groups';
import { messagesReducer } from '../messages';
import { persistReducer } from 'redux-persist';
import { localAppStorage } from './local-storage';
import { inviteSlice } from '../invite';
import { onboardingSlice } from '../onboarding';
import { linkedWorkspacesReducer } from '../linked-workspaces';
import { sentTeamInvitesSlice } from '../sent-team-invites';
import { miscellaneousSlice } from '../miscellaneous';
import { kycSlice } from '../kyc';
import { ordersSlice } from '../orders';
import { mediaSlice } from '../media';

import { schemesSlice } from '../schemes';
import { productsSlice } from '../products';
// import { addCustomerSlice } from '../add-customer';

const messagesPersistConfig = {
  key: 'messages',
  storage: localAppStorage,
  blacklist: ['messages'],
};

const appReducer = combineReducers({
  [Api.reducerPath]: Api.reducer,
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
  [miscellaneousSlice.name]: miscellaneousSlice.reducer,
  [kycSlice.name]: kycSlice.reducer,
  // [addCustomerSlice.name]: addCustomerSlice.reducer,
  [miscellaneousSlice.name]: miscellaneousSlice.reducer,
  [ordersSlice.name]: ordersSlice.reducer,
  [schemesSlice.name]: schemesSlice.reducer,
  [productsSlice.name]: productsSlice.reducer,
});

export default appReducer;
