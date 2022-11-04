import { combineReducers } from '@reduxjs/toolkit';
import { Api } from '../api/root-api';
import { userSlice } from '../auth';
import { eventsSlice } from '../events';
import { invoiceSlice } from '../invoice';
import { ledgerSlice } from '../ledger';
import { paymentSlice } from '../payment';
import { toastSlice } from '../toast';
import { userPreferenceSlice } from '../user-preference';
import { workspaceSlice } from '../workspace';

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
});

export default appReducer;
