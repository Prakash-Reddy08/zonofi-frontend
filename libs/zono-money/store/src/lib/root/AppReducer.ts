import { combineReducers } from '@reduxjs/toolkit';
import { zonoApi } from '../api';
import { customerInviteSlice } from '../customer-invite/customer-invite.slice';
import { invoiceSlice } from '../invoice/invoice-slice';
import { toastSlice } from '../toast/toast.slice';
import { userAuthSlice } from '../user-auth/userAuth.slice';
import { activeCustomerSlice } from '../customer/customer-slice';
import { agentSlice } from '../agent/slice';
import { orderDataSlice } from '../order/order-slice';
import { dateStateSlice } from '../date/date-slice';
import { productSlice } from '../product/product-slice';
import { commonDataSlice } from '../common/common-slice';

const appReducer = combineReducers({
  [zonoApi.reducerPath]: zonoApi.reducer,
  [userAuthSlice.name]: userAuthSlice.reducer,
  [customerInviteSlice.name]: customerInviteSlice.reducer,
  [invoiceSlice.name]: invoiceSlice.reducer,
  [toastSlice.name]: toastSlice.reducer,
  [activeCustomerSlice.name]: activeCustomerSlice.reducer,
  [agentSlice.name]: agentSlice.reducer,
  [orderDataSlice.name]: orderDataSlice.reducer,
  [dateStateSlice.name]: dateStateSlice.reducer,
  [productSlice.name]: productSlice.reducer,
  [commonDataSlice.name]: commonDataSlice.reducer,
});

export default appReducer;
