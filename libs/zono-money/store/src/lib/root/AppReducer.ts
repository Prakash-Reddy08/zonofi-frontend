import { combineReducers } from '@reduxjs/toolkit';
import { zonoApi } from '../api';
import { customerInviteSlice } from '../customer-invite/customer-invite.slice';
import { invoiceSlice } from '../invoice/invoice-slice';
import { toastSlice } from '../toast/toast.slice';
import { userAuthSlice } from '../user-auth/userAuth.slice';
import { activeCustomerSlice } from '../customer/customer-slice';
import { agentSlice } from '../agent/slice';

const appReducer = combineReducers({
  [zonoApi.reducerPath]: zonoApi.reducer,
  [userAuthSlice.name]: userAuthSlice.reducer,
  [customerInviteSlice.name]: customerInviteSlice.reducer,
  [invoiceSlice.name]: invoiceSlice.reducer,
  [toastSlice.name]: toastSlice.reducer,
  [activeCustomerSlice.name]: activeCustomerSlice.reducer,
  [agentSlice.name]: agentSlice.reducer,
});

export default appReducer;
