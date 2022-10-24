import { combineReducers } from '@reduxjs/toolkit';
import { invoiceSlice } from '@zonofi/zono-money-store';
import { Api } from '../api/root-api';
import { userSlice } from '../auth';
import { paymentSlice } from '../payment';
import { toastSlice } from '../toast';
import { workspaceSlice } from '../workspace';

const appReducer = combineReducers({
  [Api.reducerPath]: Api.reducer,
  [userSlice.name]: userSlice.reducer,
  [toastSlice.name]: toastSlice.reducer,
  [paymentSlice.name]: paymentSlice.reducer,
  [invoiceSlice.name]: invoiceSlice.reducer,
  [workspaceSlice.name]: workspaceSlice.reducer,
});

export default appReducer;
