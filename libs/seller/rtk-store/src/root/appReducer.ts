import { combineReducers } from '@reduxjs/toolkit';
import { invoiceSlice } from '@zonofi/zono-money-store';
import { sellerApi } from '../api/root-api';
import { userSlice } from '../auth';
import { paymentSlice } from '../payment';
import { toastSlice } from '../toast';

const appReducer = combineReducers({
  [sellerApi.reducerPath]: sellerApi.reducer,
  [userSlice.name]: userSlice.reducer,
  [toastSlice.name]: toastSlice.reducer,
  [paymentSlice.name]: paymentSlice.reducer,
  [invoiceSlice.name]: invoiceSlice.reducer,
});

export default appReducer;
