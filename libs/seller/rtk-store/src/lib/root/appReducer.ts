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
import { linkedWorkspacesSlice } from '../linked-workspaces';
import { sentTeamInvitesSlice } from '../sent-team-invites';
import { miscellaneousSlice } from '../miscellaneous';
import { kycSlice } from '../kyc';
import { ordersSlice } from '../orders';
import { mediaSlice } from '../media';
import { threadsSlice } from '../threads';
import { schemesSlice } from '../schemes';
import { productsSlice } from '../products';
import { dayBookSlice } from '../daybook';
import { customersSlice } from '../customers';
import { sessionSlice } from '../session';
import { filtersSlice } from '../filter';
import { hierarchySlice } from '../hierarchy';
import { importsSlice } from '../imports';
import { tableConfigSlice } from '../table-config';
import { returnsSlice } from '../returns';
import { superAdminSlice } from '../super-admin';
import { commsSlice } from '../channel';
import { msgSlice } from '../message';
import { drawerConfigSlice } from '../drawer-config';
import { threadSlice } from '../thread';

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
  [ledgerSlice.name]: ledgerSlice.reducer,
  [eventsSlice.name]: eventsSlice.reducer,
  [userPreferenceSlice.name]: userPreferenceSlice.reducer,
  [channelsSlice.name]: channelsSlice.reducer,
  [customerChannelGroupsSlice.name]: customerChannelGroupsSlice.reducer,
  [customerGroupSlice.name]: customerGroupSlice.reducer,
  [customersSlice.name]: customersSlice.reducer,
  messagesData: persistReducer(messagesPersistConfig, messagesReducer),
  [inviteSlice.name]: inviteSlice.reducer,
  [onboardingSlice.name]: onboardingSlice.reducer,
  [mediaSlice.name]: mediaSlice.reducer,
  [linkedWorkspacesSlice.name]: linkedWorkspacesSlice.reducer,
  [sentTeamInvitesSlice.name]: sentTeamInvitesSlice.reducer,
  [miscellaneousSlice.name]: miscellaneousSlice.reducer,
  [kycSlice.name]: kycSlice.reducer,
  [ordersSlice.name]: ordersSlice.reducer,
  [schemesSlice.name]: schemesSlice.reducer,
  [productsSlice.name]: productsSlice.reducer,
  [threadsSlice.name]: threadsSlice.reducer,
  [dayBookSlice.name]: dayBookSlice.reducer,
  [sessionSlice.name]: sessionSlice.reducer,
  [filtersSlice.name]: filtersSlice.reducer,
  [hierarchySlice.name]: hierarchySlice.reducer,
  [importsSlice.name]: importsSlice.reducer,
  [tableConfigSlice.name]: tableConfigSlice.reducer,
  [returnsSlice.name]: returnsSlice.reducer,
  [superAdminSlice.name]: superAdminSlice.reducer,
  [commsSlice.name]: commsSlice.reducer,
  [msgSlice.name]: msgSlice.reducer,
  [drawerConfigSlice.name]: drawerConfigSlice.reducer,
  [threadSlice.name]: threadSlice.reducer,
});

export default appReducer;
