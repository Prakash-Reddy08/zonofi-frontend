import { combineReducers } from '@reduxjs/toolkit';
import { zonoApi } from '../api';
import { userAuthSlice } from '../user-auth/userAuth.slice';

const appReducer = combineReducers({
  [zonoApi.reducerPath]: zonoApi.reducer,
  [userAuthSlice.name]: userAuthSlice.reducer
});

export default appReducer;
