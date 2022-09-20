import { combineReducers } from '@reduxjs/toolkit';
import { zonoApi } from '../api/zonoApi';
import { userSlice } from '../User';

const appReducer = combineReducers({
  [zonoApi.reducerPath]: zonoApi.reducer,
  [userSlice.name]: userSlice.reducer,
});

export default appReducer;
