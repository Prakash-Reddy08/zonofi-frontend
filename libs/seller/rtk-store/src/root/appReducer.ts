import { combineReducers } from '@reduxjs/toolkit';
import { Api } from '../api/root-api';
import { userSlice } from '../auth';
import { channelsSlice } from '../channels';
import { eventsSlice } from '../events';
import { invoiceSlice } from '../invoice';
import { ledgerSlice } from '../ledger';
import { paymentSlice } from '../payment';
import { toastSlice } from '../toast';
import { workspaceSlice } from '../workspace';
import { customerChannelGroupsSlice } from '../customer-channel-groups';
import { messagesReducer } from '../messages';
import { mediaReducer } from '../media';
import { sessionReducer } from '../sessions';
import { linkedWorkspacesReducer } from '../linked-workspaces';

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
  [channelsSlice.name]: channelsSlice.reducer,
  [customerChannelGroupsSlice.name]: customerChannelGroupsSlice.reducer,
  messagesData: messagesReducer,
  mediaData: mediaReducer,
  sessionData: sessionReducer,
  linkedWorkspacesData: linkedWorkspacesReducer,
});

export default appReducer;
