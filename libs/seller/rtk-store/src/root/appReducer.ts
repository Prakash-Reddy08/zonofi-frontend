import { combineReducers } from '@reduxjs/toolkit';
import { Api } from '../api/root-api';
import { userSlice } from '../auth';
import { invoiceSlice } from '../invoice';
import { paymentSlice } from '../payment';
import { toastSlice } from '../toast';
import { workspaceSlice } from '../workspace';
import { channelSlice } from '../channel';

const appReducer = combineReducers({
  [Api.reducerPath]: Api.reducer,
  [userSlice.name]: userSlice.reducer,
  [toastSlice.name]: toastSlice.reducer,
  [paymentSlice.name]: paymentSlice.reducer,
  [invoiceSlice.name]: invoiceSlice.reducer,
  [workspaceSlice.name]: workspaceSlice.reducer,
  [invoiceSlice.name]: invoiceSlice.reducer,
  [channelSlice.name]: channelSlice.reducer,
});

export default appReducer;
