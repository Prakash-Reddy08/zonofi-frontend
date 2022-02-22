import { combineReducers } from '@reduxjs/toolkit';
import { zonoApi } from '../api';
import { customerInviteSlice } from '../customer-invite/customer-invite.slice';
import { userAuthSlice } from '../user-auth/userAuth.slice';

const appReducer = combineReducers({
  [zonoApi.reducerPath]: zonoApi.reducer,
  [userAuthSlice.name]: userAuthSlice.reducer,
  [customerInviteSlice.name] : customerInviteSlice.reducer

});

export default appReducer;
