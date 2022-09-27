import { combineReducers } from '@reduxjs/toolkit';
import { sellerApi } from '../api/root-api';
import { userSlice } from '../auth';
import { toastSlice } from '../toast';

const appReducer = combineReducers({
  [sellerApi.reducerPath]: sellerApi.reducer,
  [userSlice.name]: userSlice.reducer,
  [toastSlice.name]: toastSlice.reducer
});

export default appReducer;
